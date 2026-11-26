import { Injectable } from "@nestjs/common";
import { assertPayload, EVENT_CATALOG, type EventName, type PayloadOf } from "@protatva/events";
import { outbox } from "../db/platform.schema";
import type { Db } from "../db/db.service";

/**
 * The only way a module publishes an event.
 *
 * `tx` is required: an event is written in the same transaction as the state
 * change that caused it. There is deliberately no "publish without a
 * transaction" overload — that is the API that loses events.
 */
@Injectable()
export class OutboxService {
  async publish<N extends EventName>(
    tx: Db,
    name: N,
    payload: PayloadOf<N>,
    correlationId?: string | null,
  ): Promise<void> {
    const def = EVENT_CATALOG[name];
    const checked = assertPayload(name, payload);
    await tx.insert(outbox).values({
      name,
      version: def.version,
      payload: checked as Record<string, unknown>,
      correlationId: correlationId ?? null,
    });
  }
}
