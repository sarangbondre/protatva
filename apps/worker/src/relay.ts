import { Queue } from "bullmq";
import { sql } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { outbox } from "@protatva/events";
import type { Envelope } from "@protatva/events";
import { config } from "./config";

const MAX_ATTEMPTS = 10;

/**
 * The outbox relay.
 *
 * Claims a batch of unpublished rows with FOR UPDATE SKIP LOCKED, so several
 * relay processes can run without handing the same event to two of them, then
 * enqueues each onto the bus and marks it published in the same transaction.
 *
 * Delivery is at-least-once by design: a crash between enqueue and commit
 * replays the event. Consumers must be idempotent — see consumers/idempotent.
 */
export class OutboxRelay {
  private timer: NodeJS.Timeout | null = null;
  private running = false;

  constructor(
    private readonly db: NodePgDatabase<Record<string, never>>,
    private readonly queue: Queue,
  ) {}

  start(): void {
    this.timer = setInterval(() => {
      void this.tick();
    }, config.relayIntervalMs);
  }

  async stop(): Promise<void> {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    while (this.running) await new Promise((r) => setTimeout(r, 50));
  }

  private async tick(): Promise<void> {
    if (this.running) return;
    this.running = true;
    try {
      let drained = 0;
      do {
        drained = await this.drainBatch();
      } while (drained === config.relayBatchSize);
    } catch (e) {
      console.error("[relay] batch failed", e);
    } finally {
      this.running = false;
    }
  }

  private async drainBatch(): Promise<number> {
    return this.db.transaction(async (tx) => {
      const claimed = await tx.execute<{
        id: number;
        event_id: string;
        name: string;
        version: number;
        payload: unknown;
        correlation_id: string | null;
        occurred_at: Date;
        attempts: number;
      }>(sql`
        select id, event_id, name, version, payload, correlation_id, occurred_at, attempts
        from platform.outbox
        where published_at is null and attempts < ${MAX_ATTEMPTS}
        order by id asc
        limit ${config.relayBatchSize}
        for update skip locked
      `);

      const rows = claimed.rows;
      if (!rows.length) return 0;

      for (const row of rows) {
        const envelope: Envelope = {
          id: row.event_id,
          name: row.name,
          version: row.version,
          occurredAt: new Date(row.occurred_at).toISOString(),
          correlationId: row.correlation_id,
          payload: row.payload,
        };
        try {
          await this.queue.add(row.name, envelope, {
            jobId: row.event_id,
            removeOnComplete: 1000,
            removeOnFail: 5000,
            attempts: 5,
            backoff: { type: "exponential", delay: 2000 },
          });
          await tx.execute(
            sql`update platform.outbox set published_at = now() where id = ${row.id}`,
          );
        } catch (e) {
          const message = e instanceof Error ? e.message : String(e);
          await tx.execute(sql`
            update platform.outbox
            set attempts = attempts + 1, last_error = ${message}
            where id = ${row.id}
          `);
          console.error("[relay] could not enqueue " + row.name, message);
        }
      }
      return rows.length;
    });
  }
}

export { outbox };
