import { z } from "zod";

/**
 * Numbers nobody is reachable on. 9999999999 satisfies every format rule
 * there is — ten digits, starts with a 9 — so format checking alone lets the
 * most common placeholder straight through.
 */
function isPlaceholderNumber(local: string): boolean {
  if (/^(\d)\1{9}$/.test(local)) return true; // 9999999999, 8888888888
  if ("9876543210".includes(local)) return true; // 9876543210 and its runs
  if ("0123456789".includes(local)) return true; // 1234567890 and its runs
  if (/^(\d\d)\1{4}$/.test(local)) return true; // 9898989898
  return false;
}

/** Indian mobile number, stored and transported as E.164 (+91XXXXXXXXXX). */
export const phoneSchema = z
  .string()
  .trim()
  .transform((v) => v.replace(/[\s-()]/g, ""))
  .refine((v) => /^(\+91)?[6-9]\d{9}$/.test(v), {
    message: "Enter a valid Indian mobile number",
  })
  .refine((v) => !isPlaceholderNumber(v.replace(/^\+91/, "")), {
    message: "That number does not look real — please check it",
  })
  .transform((v) => (v.startsWith("+91") ? v : `+91${v}`));

/**
 * Domains reserved by RFC 2606 and RFC 6761 precisely so that they can never
 * receive mail. Anything here is a placeholder by definition, not a typo.
 */
const RESERVED_EMAIL_DOMAINS = new Set([
  "example.com",
  "example.net",
  "example.org",
  "localhost",
]);
const RESERVED_EMAIL_TLDS = new Set(["test", "example", "invalid", "localhost", "local"]);

export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .email()
  .refine(
    (v) => {
      const domain = v.slice(v.lastIndexOf("@") + 1);
      const tld = domain.slice(domain.lastIndexOf(".") + 1);
      return !RESERVED_EMAIL_DOMAINS.has(domain) && !RESERVED_EMAIL_TLDS.has(tld);
    },
    { message: "That address cannot receive mail — please use a real one" },
  );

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
