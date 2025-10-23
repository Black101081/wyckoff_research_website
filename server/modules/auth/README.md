# Auth Module

This module demonstrates how to implement the `POST /auth/register` endpoint using Express and Prisma. It follows a layered architecture with:

- **Validation** via [Zod](https://github.com/colinhacks/zod) in `server/validations/auth.validation.ts`.
- **Business logic** in `AuthService` (`server/modules/auth/auth.service.ts`) which encapsulates password hashing, persistence, and token generation.
- **HTTP controller** (`server/modules/auth/auth.controller.ts`) that handles request/response formatting and error mapping.
- **Express router** (`server/modules/auth/auth.routes.ts`) that wires the controller to the `/auth/register` path.

## Usage

```ts
import express from "express";
import { authRouter } from "./modules/auth/auth.routes";

const app = express();
app.use(express.json());
app.use("/auth", authRouter);
```

Ensure the following environment variables are configured before starting the server:

- `DATABASE_URL` – consumed by Prisma (see your Prisma schema for details)
- `JWT_ACCESS_SECRET` – secret key for access token signing
- `JWT_REFRESH_SECRET` – secret key for refresh token signing

## Request Example

`POST /auth/register`

```json
{
  "email": "jane@example.com",
  "password": "Sup3rSecure!",
  "username": "jane_doe",
  "fullName": "Jane Doe",
  "timezone": "Asia/Ho_Chi_Minh"
}
```

## Success Response

```json
{
  "data": {
    "user": {
      "id": "8d1d29cf-f41f-46fe-a7f5-4ad7b5d41867",
      "email": "jane@example.com",
      "username": "jane_doe",
      "fullName": "Jane Doe",
      "timezone": "Asia/Ho_Chi_Minh",
      "createdAt": "2024-05-01T12:00:00.000Z",
      "updatedAt": "2024-05-01T12:00:00.000Z"
    },
    "tokens": {
      "accessToken": "<jwt>",
      "refreshToken": "<jwt>"
    }
  }
}
```

## Error Responses

### Validation error (missing fields)

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid registration payload.",
    "details": {
      "fieldErrors": {
        "email": ["Email is required."],
        "password": ["Password must be at least 8 characters long."]
      }
    }
  }
}
```

### Duplicate email/username

```json
{
  "error": {
    "code": "DuplicateUserError",
    "message": "Email or username is already in use."
  }
}
```

### Unexpected server failure

Unhandled exceptions bubble to the global error middleware so you can log and return a `500 Internal Server Error` response consistently.

## Developer Notes

- Passwords are hashed with bcrypt using 12 salt rounds before storage.
- Refresh tokens are rotated per registration and stored hashed in the database for security.
- Adjust `AuthService` options if you need custom token lifetimes or want to inject a shared `PrismaClient` instance (useful for testing).
- Align your Prisma schema with the existing SQL migration by using `@@map` and `@map` attributes so camelCase fields such as `passwordHash` map to snake_case columns (e.g. `password_hash`).
