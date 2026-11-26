import { z } from "zod";

/** Indian mobile number, stored and transported as E.164 (+91XXXXXXXXXX). */
export const phoneSchema = z
  .string()
  .trim()
  .transform((v) => v.replace(/[\s-()]/g, ""))
  .refine((v) => /^(\+91)?[6-9]\d{9}$/.test(v), {
    message: "Enter a valid Indian mobile number",
  })
  .transform((v) => (v.startsWith("+91") ? v : `+91${v}`));

export const emailSchema = z.string().trim().toLowerCase().email();

export const paginationSchema = z.object({
  limit: z.coerce.number().int().min(1).max(200).default(50),
  cursor: z.string().optional(),
});
export type Pagination = z.infer<typeof paginationSchema>;

export type ApiError = { statusCode: number; code: string; message: string };
