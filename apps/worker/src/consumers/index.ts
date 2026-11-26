import type Redis from "ioredis";
import { EVENT_CATALOG, type Envelope, type EventName } from "@protatva/events";
import { driverFor } from "../drivers/index";
import { render } from "../templates";

export type Handler = (envelope: Envelope, ctx: Ctx) => Promise<void>;
export type Ctx = { redis: Redis };

/**
 * Delivery is at-least-once, so a handler can be invoked twice for the same
 * event. This marks an event id as handled in Redis and skips the repeat.
 * Good enough for messaging; anything that moves money gets a database
 * uniqueness constraint instead.
 */
async function once(redis: Redis, key: string, fn: () => Promise<void>): Promise<void> {
  const first = await redis.set("handled:" + key, "1", "EX", 60 * 60 * 24 * 7, "NX");
  if (first !== "OK") {
    console.log("[consumer] skipping repeat of " + key);
    return;
  }
  try {
    await fn();
  } catch (e) {
    // Let the retry see it again.
    await redis.del("handled:" + key);
    throw e;
  }
}

const handlers: Partial<Record<EventName, Handler[]>> = {
  "notification.requested": [
    async (envelope, { redis }) => {
      const payload = EVENT_CATALOG["notification.requested"].payload.parse(envelope.payload);
      await once(redis, envelope.id + ":send", async () => {
        const { subject, body } = render(payload.template, payload.data);
        await driverFor(payload.channel).send({ to: payload.to, subject, body });
      });
    },
  ],

  "waitlist.signup.created": [
    async (envelope, { redis }) => {
      const payload = EVENT_CATALOG["waitlist.signup.created"].payload.parse(envelope.payload);
      await once(redis, envelope.id + ":team-alert", async () => {
        const { subject, body } = render("waitlist_team_alert", payload);
        const to = process.env.TEAM_ALERT_EMAIL;
        if (!to) {
          console.log("[consumer] TEAM_ALERT_EMAIL not set — skipping team alert");
          return;
        }
        await driverFor("email").send({ to, subject, body });
      });
    },
  ],

  "waitlist.signup.verified": [
    async (envelope) => {
      const payload = EVENT_CATALOG["waitlist.signup.verified"].payload.parse(envelope.payload);
      console.log("[consumer] lead " + payload.leadId + " verified at " + payload.verifiedAt);
    },
  ],
};

export async function dispatch(envelope: Envelope, ctx: Ctx): Promise<void> {
  const list = handlers[envelope.name as EventName];
  if (!list || !list.length) return;
  for (const handler of list) {
    await handler(envelope, ctx);
  }
}
