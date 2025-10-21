import type { CreateExpressContextOptions } from "@trpc/server/adapters/express";


import { sdk } from "./sdk";

export type TrpcContext = {
  req: CreateExpressContextOptions["req"];
  res: CreateExpressContextOptions["res"];
  user: any | null; // Changed to 'any' as user type is no longer inferred from db schema
};

export async function createContext(
  opts: CreateExpressContextOptions
): Promise<TrpcContext> {
  let user: any | null = null; // Changed to 'any'

  try {
    // user = await sdk.authenticateRequest(opts.req); // Authentication removed for static site
  } catch (error) {
    // Authentication is optional for public procedures.

  }

  return {
    req: opts.req,
    res: opts.res,
    user,
  };
}
