import { bigserial, integer, jsonb, pgSchema, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const platform = pgSchema("platform");

/**
 * The transactional outbox — the durable edge of the bus, so it is defined
 * here beside the event catalog rather than inside any one application. The
 * API writes rows inside domain transactions; the worker's relay drains them.
 *
 * One definition, imported by both, so the producer and the relay can never
 * drift apart.
 */
export const outbox = platform.table("outbox", {
  id: bigserial("id", { mode: "number" }).primaryKey(),
  eventId: uuid("event_id").notNull().defaultRandom(),
  name: text("name").notNull(),
  version: integer("version").notNull(),
  payload: jsonb("payload").notNull(),
  correlationId: text("correlation_id"),
  occurredAt: timestamp("occurred_at", { withTimezone: true }).notNull().defaultNow(),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  attempts: integer("attempts").notNull().default(0),
  lastError: text("last_error"),
});
