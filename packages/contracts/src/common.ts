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

export type ContactChannel = "email" | "sms";
export type Contact = { channel: ContactChannel; value: string };

/**
 * One field, either kind. The waiting-list form asks for a mobile number *or*
 * an email and works out which it got — asking for both is what makes people
 * close the tab.
 *
 * Returns null when it is neither, which is the whole validation rule.
 */
export function classifyContact(raw: string): Contact | null {
  const v = raw.trim();
  if (!v) return null;

  if (v.includes("@")) {
    const parsed = emailSchema.safeParse(v);
    return parsed.success ? { channel: "email", value: parsed.data } : null;
  }

  const parsed = phoneSchema.safeParse(v);
  return parsed.success ? { channel: "sms", value: parsed.data } : null;
}

export const paginationSchema = z.object({
  limit: z.coerce.number().int().min(1).max(200).default(50),
  cursor: z.string().optional(),
});
export type Pagination = z.infer<typeof paginationSchema>;

export type ApiError = { statusCode: number; code: string; message: string };
