import { Injectable } from "@nestjs/common";
import { OutboxService } from "../../platform/outbox/outbox.service";
import type { Db } from "../../platform/db/db.service";

export type NotifyChannel = "sms" | "email" | "whatsapp";

/**
 * The API never talks to a messaging provider. It records the intent as an
 * event; apps/worker owns the drivers and the retries. That keeps a slow or
 * failing provider off the request path, and makes every message replayable.
 */
@Injectable()
export class NotificationsService {
  constructor(private readonly outbox: OutboxService) {}

  async request(
    tx: Db,
    channel: NotifyChannel,
    to: string,
    template: string,
    data: Record<string, unknown> = {},
    correlationId?: string | null,
  ): Promise<void> {
    await this.outbox.publish(
      tx,
      "notification.requested",
      { channel, to, template, data },
      correlationId,
    );
  }
}
