import { z } from "zod";

/**
 * Every event on the bus is wrapped in this envelope. `version` is the
 * payload schema version for that event name; consumers upcast old
 * versions rather than branching on shape.
 */
export const envelopeSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  version: z.number().int().positive(),
  occurredAt: z.string(),
  /** Correlates every event caused by one inbound request. */
  correlationId: z.string().nullable(),
  payload: z.unknown(),
});
export type Envelope<T = unknown> = Omit<z.infer<typeof envelopeSchema>, "payload"> & {
  payload: T;
};
