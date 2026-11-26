import { pgSchema, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const waitlist = pgSchema("waitlist");

/**
 * Exactly one of `email` / `phone` is set at signup — the form takes either.
 * Both stay nullable so the other can be filled in later without a migration,
 * and both stay unique; Postgres allows any number of NULLs in a unique index,
 * which is precisely the behaviour wanted here.
 *
 * `name` is null until there is a reason to ask for it, which is the first
 * order, not the first visit.
 */
export const leads = waitlist.table("leads", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name"),
  email: text("email").unique(),
  phone: text("phone").unique(),
  status: text("status").notNull().default("subscribed"),
  source: text("source"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  unsubscribedAt: timestamp("unsubscribed_at", { withTimezone: true }),
});
