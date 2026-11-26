import { Injectable } from "@nestjs/common";
import { createHash, randomInt } from "node:crypto";
import { and, eq, gt, isNull } from "drizzle-orm";
import type { Db } from "../../platform/db/db.service";
import { otpCodes } from "./identity.schema";

const TTL_MINUTES = 10;
const MAX_ATTEMPTS = 5;

export type OtpIssue = { subject: string; channel: "sms" | "email"; destination: string };
export type OtpResult = { ok: true } | { ok: false; reason: "expired" | "mismatch" | "exhausted" };

@Injectable()
export class OtpService {
  private hash(code: string, subject: string): string {
    return createHash("sha256").update(subject + ":" + code).digest("hex");
  }

  /**
   * Issues a code inside the caller's transaction and returns it in the clear
   * exactly once, so the caller can request the message that carries it. Only
   * the hash is stored.
   */
  async issue(tx: Db, input: OtpIssue): Promise<string> {
    const code = String(randomInt(0, 1000000)).padStart(6, "0");
    const expiresAt = new Date(Date.now() + TTL_MINUTES * 60000);
    await tx.insert(otpCodes).values({
      subject: input.subject,
      channel: input.channel,
      destination: input.destination,
      codeHash: this.hash(code, input.subject),
      expiresAt,
    });
    return code;
  }

  async verify(tx: Db, subject: string, code: string): Promise<OtpResult> {
    const rows = await tx
      .select()
      .from(otpCodes)
      .where(
        and(
          eq(otpCodes.subject, subject),
          isNull(otpCodes.consumedAt),
          gt(otpCodes.expiresAt, new Date()),
        ),
      )
      .orderBy(otpCodes.createdAt);

    const row = rows.at(-1);
    if (!row) return { ok: false, reason: "expired" };
    if (row.attempts >= MAX_ATTEMPTS) return { ok: false, reason: "exhausted" };

    if (row.codeHash !== this.hash(code, subject)) {
      await tx
        .update(otpCodes)
        .set({ attempts: row.attempts + 1 })
        .where(eq(otpCodes.id, row.id));
      return { ok: false, reason: "mismatch" };
    }

    await tx.update(otpCodes).set({ consumedAt: new Date() }).where(eq(otpCodes.id, row.id));
    return { ok: true };
  }
}
