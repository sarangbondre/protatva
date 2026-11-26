import { Injectable } from "@nestjs/common";
import { and, count, desc, eq, ilike, or } from "drizzle-orm";
import {
  classifyContact,
  type Lead,
  type LeadListQuery,
  type LeadListResult,
  type WaitlistSignupInput,
  type WaitlistSignupResult,
} from "@protatva/contracts";
import { DbService, type Db } from "../../platform/db/db.service";
import { OutboxService } from "../../platform/outbox/outbox.service";
import { NotificationsService } from "../notifications/notifications.service";
import { leads } from "./waitlist.schema";

function toLead(row: typeof leads.$inferSelect): Lead {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    status: row.status as Lead["status"],
    source: row.source,
    createdAt: row.createdAt.toISOString(),
  };
}

@Injectable()
export class WaitlistService {
  constructor(
    private readonly dbs: DbService,
    private readonly outbox: OutboxService,
    private readonly notifications: NotificationsService,
  ) {}

  /**
   * One transaction: the lead row, the signup event and the request for the
   * welcome message all commit together or not at all.
   *
   * There is no one-time code. A pre-launch list is not an account, and an OTP
   * step costs more signups than the stray typo it catches. The confirmation
   * message doubles as the proof that the address or number was real.
   */
  async signup(input: WaitlistSignupInput): Promise<WaitlistSignupResult> {
    // The schema already refused anything classifyContact rejects.
    const contact = classifyContact(input.contact)!;
    const column = contact.channel === "email" ? leads.email : leads.phone;

    return this.dbs.transaction(async (tx: Db) => {
      const [existing] = await tx
        .select()
        .from(leads)
        .where(eq(column, contact.value))
        .limit(1);

      if (existing) {
        // Signing up twice is not a failure; it is someone who forgot.
        return { leadId: existing.id, channel: contact.channel, alreadyOnList: true };
      }

      const [row] = await tx
        .insert(leads)
        .values({
          email: contact.channel === "email" ? contact.value : null,
          phone: contact.channel === "sms" ? contact.value : null,
          source: input.source ?? null,
        })
        .returning();

      await this.outbox.publish(tx, "waitlist.signup.created", {
        leadId: row.id,
        channel: contact.channel,
        contact: contact.value,
        source: row.source,
      });

      await this.notifications.request(
        tx,
        contact.channel,
        contact.value,
        "waitlist_welcome",
        {},
      );

      return { leadId: row.id, channel: contact.channel, alreadyOnList: false };
    });
  }

  async list(query: LeadListQuery): Promise<LeadListResult> {
    const filters = [];
    if (query.status) filters.push(eq(leads.status, query.status));
    if (query.q) {
      const needle = "%" + query.q + "%";
      filters.push(
        or(ilike(leads.name, needle), ilike(leads.email, needle), ilike(leads.phone, needle))!,
      );
    }
    const where = filters.length ? and(...filters) : undefined;

    const rows = await this.dbs.db
      .select()
      .from(leads)
      .where(where)
      .orderBy(desc(leads.createdAt))
      .limit(query.limit)
      .offset(query.offset);

    const [{ value: total }] = await this.dbs.db
      .select({ value: count() })
      .from(leads)
      .where(where);

    return { items: rows.map(toLead), total: Number(total) };
  }

  async exportCsv(): Promise<string> {
    const rows = await this.dbs.db.select().from(leads).orderBy(desc(leads.createdAt));
    const esc = (v: string | null) => '"' + String(v ?? "").replace(/"/g, '""') + '"';
    const header = "name,email,phone,status,source,created_at";
    const lines = rows.map((r) =>
      [
        esc(r.name),
        esc(r.email),
        esc(r.phone),
        esc(r.status),
        esc(r.source),
        esc(r.createdAt.toISOString()),
      ].join(","),
    );
    return [header, ...lines].join("\n");
  }
}
