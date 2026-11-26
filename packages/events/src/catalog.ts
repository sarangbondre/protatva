import { z } from "zod";

/**
 * The event catalog. Naming is `domain.entity.verb`, past tense.
 *
 * Adding an event: add it here with a version of 1. Changing a payload:
 * bump `version` and keep the old schema so consumers can upcast. A
 * module publishes only its own domain's events.
 */
function defineEvent<N extends string, S extends z.ZodTypeAny>(
  name: N,
  version: number,
  payload: S,
) {
  return { name, version, payload } as const;
}

export const WaitlistSignupCreated = defineEvent(
  "waitlist.signup.created",
  1,
  z.object({
    leadId: z.string().uuid(),
    name: z.string(),
    email: z.string(),
    phone: z.string(),
    source: z.string().nullable(),
  }),
);

export const WaitlistSignupVerified = defineEvent(
  "waitlist.signup.verified",
  1,
  z.object({
    leadId: z.string().uuid(),
    email: z.string(),
    phone: z.string(),
    verifiedAt: z.string(),
  }),
);

export const NotificationRequested = defineEvent(
  "notification.requested",
  1,
  z.object({
    channel: z.enum(["sms", "email", "whatsapp"]),
    to: z.string(),
    template: z.string(),
    data: z.record(z.string(), z.unknown()).default({}),
  }),
);

export const EVENT_CATALOG = {
  [WaitlistSignupCreated.name]: WaitlistSignupCreated,
  [WaitlistSignupVerified.name]: WaitlistSignupVerified,
  [NotificationRequested.name]: NotificationRequested,
} as const;

export type EventName = keyof typeof EVENT_CATALOG;
export type PayloadOf<N extends EventName> = z.infer<(typeof EVENT_CATALOG)[N]["payload"]>;

/** Throws if a payload does not match the catalog — publishers call this. */
export function assertPayload<N extends EventName>(name: N, payload: unknown): PayloadOf<N> {
  return EVENT_CATALOG[name].payload.parse(payload) as PayloadOf<N>;
}
