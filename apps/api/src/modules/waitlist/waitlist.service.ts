import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { and, count, desc, eq, ilike, or } from "drizzle-orm";
import type {
  Lead,
  LeadListQuery,
  LeadListResult,
  WaitlistSignupInput,
  WaitlistVerifyInput,
} from "@protatva/contracts";
import { DbService, type Db } from "../../platform/db/db.service";
import { OutboxService } from "../../platform/outbox/outbox.service";
import { OtpService } from "../identity/otp.service";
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
    verifiedAt: row.verifiedAt ? row.verifiedAt.toISOString() : null,
  };
}

@Injectable()
export class WaitlistService {
  constructor(
    private readonly dbs: DbService,
    private readonly outbox: OutboxService,
    private readonly otp: OtpService,
    private readonly notifications: NotificationsService,
  ) {}

  /**
   * One transaction: the lead row, the OTP, the signup event and the request
   * for the message that carries the code all commit together or not at all.
   */
  async signup(input: WaitlistSignupInput): Promise<{ leadId: string; status: Lead["status"] }> {
    return this.dbs.transaction(async (tx: Db) => {
      const existing = await tx
        .select()
        .from(leads)
        .where(or(eq(leads.email, input.email), eq(leads.phone, input.phone)))
        .limit(1);

      if (existing.length && existing[0].status === "verified") {
        throw new ConflictException({
          code: "already_on_list",
          message: "You are already on the list — we will be in touch.",
        });
      }

      const row =
        existing[0] ??
        (
          await tx
            .insert(leads)
            .values({
              name: input.name,
              email: input.email,
              phone: input.phone,
              source: input.source ?? null,
            })
            .returning()
        )[0];

      const code = await this.otp.issue(tx, {
        subject: "waitlist:" + row.id,
        channel: "sms",
        destination: row.phone,
      });

      await this.outbox.publish(tx, "waitlist.signup.created", {
        leadId: row.id,
        name: row.name,
        email: row.email,
        phone: row.phone,
        source: row.source,
      });

      await this.notifications.request(tx, "sms", row.phone, "waitlist_otp", {
        code,
        name: row.name,
      });

      return { leadId: row.id, status: row.status as Lead["status"] };
    });
  }

  async verify(input: WaitlistVerifyInput): Promise<{ status: Lead["status"] }> {
    return this.dbs.transaction(async (tx: Db) => {
      const [row] = await tx.select().from(leads).where(eq(leads.id, input.leadId)).limit(1);
      if (!row) throw new NotFoundException({ code: "unknown_lead", message: "Start again" });
      if (row.status === "verified") return { status: "verified" as const };

      const result = await this.otp.verify(tx, "waitlist:" + row.id, input.code);
      if (!result.ok) {
        throw new ConflictException({
          code: "otp_" + result.reason,
          message:
            result.reason === "mismatch"
              ? "That code is not right"
              : "That code has expired — request a new one",
        });
      }

      const verifiedAt = new Date();
      await tx
        .update(leads)
        .set({ status: "verified", verifiedAt })
        .where(eq(leads.id, row.id));

      await this.outbox.publish(tx, "waitlist.signup.verified", {
        leadId: row.id,
        email: row.email,
        phone: row.phone,
        verifiedAt: verifiedAt.toISOString(),
      });

      await this.notifications.request(tx, "email", row.email, "waitlist_welcome", {
        name: row.name,
      });

      return { status: "verified" as const };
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
    const header = "name,email,phone,status,source,created_at,verified_at";
    const lines = rows.map((r) =>
      [
        esc(r.name),
        esc(r.email),
        esc(r.phone),
        esc(r.status),
        esc(r.source),
        esc(r.createdAt.toISOString()),
        esc(r.verifiedAt ? r.verifiedAt.toISOString() : null),
      ].join(","),
    );
    return [header, ...lines].join("\n");
  }
}
