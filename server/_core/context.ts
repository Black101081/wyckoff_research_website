import type { CreateExpressContextOptions } from "@trpc/server/adapters/express";
import type { users } from "../../drizzle/schema";
import type { InferSelectModel } from "drizzle-orm";
import { sdk } from "./sdk";

export type TrpcContext = {
  req: CreateExpressContextOptions["req"];
  res: CreateExpressContextOptions["res"];
  user: InferSelectModel<typeof users> | null;
};

export async function createContext(
  opts: CreateExpressContextOptions
): Promise<TrpcContext> {
  let user: InferSelectModel<typeof users> | null = null;

  try {
    user = await sdk.authenticateRequest(opts.req);
  } catch (error) {
    // Authentication is optional for public procedures.
    user = null;
  }

  return {
    req: opts.req,
    res: opts.res,
    user,
  };
}
