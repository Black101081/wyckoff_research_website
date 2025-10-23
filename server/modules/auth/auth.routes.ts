import { Router } from "express";

import { register } from "./auth.controller";

/**
 * Router mounting all authentication related HTTP endpoints.
 * Currently only exposes the registration handler.
 */
export const authRouter = Router();

authRouter.post("/register", register);
