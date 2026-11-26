import { z } from "zod";
import { emailSchema } from "./common";

export const staffLoginInput = z.object({
  email: emailSchema,
  password: z.string().min(8).max(200),
});
export type StaffLoginInput = z.infer<typeof staffLoginInput>;

export const staffRole = z.enum(["admin", "ops", "support", "marketing", "finance"]);
export type StaffRole = z.infer<typeof staffRole>;

export const staffUser = z.object({
  id: z.string().uuid(),
  email: z.string(),
  name: z.string(),
  role: staffRole,
});
export type StaffUser = z.infer<typeof staffUser>;
