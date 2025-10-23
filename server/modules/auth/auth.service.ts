import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import jwt from "jsonwebtoken";

import type { RegisterInput } from "../../validations/auth.validation";

/**
 * Custom error base-class that allows us to surface HTTP friendly
 * status codes/messages from the service layer.
 */
export class ServiceError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = "ServiceError";
  }
}

/**
 * Dedicated error for duplicate email/username conflicts.
 */
export class DuplicateUserError extends ServiceError {
  constructor(message = "Email or username is already in use.") {
    super(409, message);
    this.name = "DuplicateUserError";
  }
}

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

export interface RegisterResult {
  user: {
    id: string;
    email: string;
    username: string;
    fullName?: string | null;
    timezone?: string | null;
    createdAt: Date;
    updatedAt: Date;
  };
  tokens: TokenPair;
}

export interface AuthServiceOptions {
  accessTokenTtl?: string | number;
  refreshTokenTtl?: string | number;
  prismaClient?: PrismaClient;
}

/**
 * Service responsible for the business logic of the authentication module.
 * It hashes passwords, persists users, and generates JWT token pairs.
 */
export class AuthService {
  private prisma: PrismaClient;
  private accessTokenTtl: string | number;
  private refreshTokenTtl: string | number;

  constructor(options: AuthServiceOptions = {}) {
    this.prisma = options.prismaClient ?? new PrismaClient();
    this.accessTokenTtl = options.accessTokenTtl ?? "15m";
    this.refreshTokenTtl = options.refreshTokenTtl ?? "30d";
  }

  /**
   * Hash the raw password using bcrypt with a cost factor of 12.
   */
  private async hashPassword(password: string) {
    const saltRounds = 12;
    return bcrypt.hash(password, saltRounds);
  }

  /**
   * Helper to generate an access token signed with the configured secret.
   */
  private generateAccessToken(userId: string, username: string) {
    const secret = process.env.JWT_ACCESS_SECRET;
    if (!secret) {
      throw new ServiceError(500, "Missing JWT access secret configuration.");
    }

    return jwt.sign({ sub: userId, username }, secret, {
      expiresIn: this.accessTokenTtl,
    });
  }

  /**
   * Helper to generate a refresh token and persist its hash for revocation support.
   */
  private async generateAndStoreRefreshToken(userId: string) {
    const secret = process.env.JWT_REFRESH_SECRET;
    if (!secret) {
      throw new ServiceError(500, "Missing JWT refresh secret configuration.");
    }

    const refreshToken = jwt.sign({ sub: userId }, secret, {
      expiresIn: this.refreshTokenTtl,
    });

    const hashedToken = await bcrypt.hash(refreshToken, 12);

    try {
      await this.prisma.refreshToken.create({
        data: {
          userId,
          token: hashedToken,
          expiresAt: new Date(Date.now() + this.getExpiryMs(this.refreshTokenTtl)),
        },
      });
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === "P2002"
      ) {
        throw new ServiceError(500, "Failed to store refresh token.");
      }
      throw error;
    }

    return refreshToken;
  }

  private getExpiryMs(ttl: string | number) {
    if (typeof ttl === "number") {
      return ttl * 1000;
    }

    // Basic parser for shorthand durations (e.g., 15m, 30d)
    const match = ttl.match(/^(\d+)([smhd])$/);
    if (!match) {
      throw new ServiceError(500, "Invalid token TTL configuration.");
    }

    const value = Number(match[1]);
    const unit = match[2];

    switch (unit) {
      case "s":
        return value * 1000;
      case "m":
        return value * 60 * 1000;
      case "h":
        return value * 60 * 60 * 1000;
      case "d":
        return value * 24 * 60 * 60 * 1000;
      default:
        throw new ServiceError(500, "Unsupported TTL unit.");
    }
  }

  /**
   * Public method that orchestrates registration.
   */
  async register(payload: RegisterInput): Promise<RegisterResult> {
    const normalizedEmail = payload.email.toLowerCase();
    const normalizedUsername = payload.username.toLowerCase();

    const existing = await this.prisma.user.findFirst({
      where: {
        OR: [
          { email: normalizedEmail },
          { username: normalizedUsername },
        ],
      },
    });

    if (existing) {
      throw new DuplicateUserError();
    }

    const hashedPassword = await this.hashPassword(payload.password);

    try {
      const user = await this.prisma.user.create({
        data: {
          email: normalizedEmail,
          username: normalizedUsername,
          passwordHash: hashedPassword,
          fullName: payload.fullName,
          timezone: payload.timezone ?? "UTC",
        },
      });

      const accessToken = this.generateAccessToken(user.id, user.username);
      const refreshToken = await this.generateAndStoreRefreshToken(user.id);

      return {
        user: {
          id: user.id,
          email: user.email,
          username: user.username,
          fullName: user.fullName,
          timezone: user.timezone,
          createdAt: user.createdAt,
          updatedAt: user.updatedAt,
        },
        tokens: {
          accessToken,
          refreshToken,
        },
      };
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === "P2002"
      ) {
        throw new DuplicateUserError();
      }
      throw error;
    }
  }
}
