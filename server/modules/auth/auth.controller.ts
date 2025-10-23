import type { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";

import { registerSchema } from "../../validations/auth.validation";
import { AuthService, ServiceError } from "./auth.service";

// Instantiate the service once per module. In a real application you could
// inject shared instances via a dependency injection container.
const authService = new AuthService();

/**
 * Controller method responsible for handling POST /auth/register requests.
 * It validates the request body, calls into the service layer, and formats
 * the HTTP response.
 */
export const register = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    // Validate and parse the incoming payload with helpful errors.
    const payload = registerSchema.parse(req.body);

    const result = await authService.register(payload);

    // Surface a consistent response shape for consumers.
    return res.status(201).json({
      data: result,
    });
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({
        error: {
          code: "VALIDATION_ERROR",
          message: "Invalid registration payload.",
          details: error.flatten(),
        },
      });
    }

    if (error instanceof ServiceError) {
      return res.status(error.status).json({
        error: {
          code: error.name,
          message: error.message,
        },
      });
    }

    // For any unexpected errors we still delegate to the central error handler
    // so logging/monitoring remains consistent.
    return next(error);
  }
};
