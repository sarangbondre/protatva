import { integer, pgSchema, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const identity = pgSchema("identity");

export const staffUsers = identity.table("staff_users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  role: text("role").notNull().default("ops"),
  passwordHash: text("password_hash").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  lastLoginAt: timestamp("last_login_at", { withTimezone: true }),
});

/** Short-lived one-time codes. The code itself is never stored in the clear. */
export const otpCodes = identity.table("otp_codes", {
  id: uuid("id").primaryKey().defaultRandom(),
  /** What the code authorises, e.g. "waitlist:<leadId>". */
  subject: text("subject").notNull(),
  channel: text("channel").notNull(),
  destination: text("destination").notNull(),
  codeHash: text("code_hash").notNull(),
  attempts: integer("attempts").notNull().default(0),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  consumedAt: timestamp("consumed_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
