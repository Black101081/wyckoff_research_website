import { z } from "zod";

/**
 * Validation schema for the registration endpoint payload.
 * We use Zod to provide both runtime validation and static TypeScript inference.
 */
export const registerSchema = z
  .object({
    email: z
      .string({ required_error: "Email is required." })
      .email("Email must be a valid email address."),
    password: z
      .string({ required_error: "Password is required." })
      .min(8, "Password must be at least 8 characters long."),
    username: z
      .string({ required_error: "Username is required." })
      .min(3, "Username must be at least 3 characters long.")
      .max(30, "Username cannot exceed 30 characters."),
    fullName: z
      .string()
      .min(1, "Full name cannot be empty.")
      .max(100, "Full name cannot exceed 100 characters.")
      .optional(),
    timezone: z
      .string()
      .min(1, "Timezone is required.")
      .default("UTC"),
  })
  .strict();

export type RegisterInput = z.infer<typeof registerSchema>;
