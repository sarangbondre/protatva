import { Injectable, Logger, type OnModuleInit } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { eq } from "drizzle-orm";
import { SignJWT, jwtVerify } from "jose";
import type { StaffUser } from "@protatva/contracts";
import { DbService } from "../../platform/db/db.service";
import { staffUsers } from "./identity.schema";
import { hashPassword, verifyPassword } from "./password";

@Injectable()
export class StaffService implements OnModuleInit {
  private readonly log = new Logger(StaffService.name);
  private readonly secret: Uint8Array;
  private readonly ttlHours: number;

  constructor(
    private readonly dbs: DbService,
    private readonly config: ConfigService,
  ) {
    const secret = this.config.get<string>("JWT_SECRET");
    if (!secret || secret.length < 32) {
      throw new Error("JWT_SECRET must be at least 32 characters");
    }
    this.secret = new TextEncoder().encode(secret);
    this.ttlHours = Number(this.config.get("SESSION_TTL_HOURS") ?? 720);
  }

  /** Dev convenience: create the first staff user if the table is empty. */
  async onModuleInit(): Promise<void> {
    const email = this.config.get<string>("SEED_STAFF_EMAIL");
    const password = this.config.get<string>("SEED_STAFF_PASSWORD");
    if (!email || !password) return;
    const existing = await this.dbs.db.select().from(staffUsers).limit(1);
    if (existing.length) return;
    await this.dbs.db.insert(staffUsers).values({
      email: email.toLowerCase(),
      name: "Operations",
      role: "admin",
      passwordHash: await hashPassword(password),
    });
    this.log.warn("Seeded first staff user " + email + " — change this password.");
  }

  async login(
    email: string,
    password: string,
  ): Promise<{ user: StaffUser; token: string } | null> {
    const [row] = await this.dbs.db
      .select()
      .from(staffUsers)
      .where(eq(staffUsers.email, email))
      .limit(1);
    if (!row) return null;
    if (!(await verifyPassword(password, row.passwordHash))) return null;

    await this.dbs.db
      .update(staffUsers)
      .set({ lastLoginAt: new Date() })
      .where(eq(staffUsers.id, row.id));

    const user: StaffUser = {
      id: row.id,
      email: row.email,
      name: row.name,
      role: row.role as StaffUser["role"],
    };

    const token = await new SignJWT({ role: user.role })
      .setProtectedHeader({ alg: "HS256" })
      .setSubject(user.id)
      .setIssuedAt()
      .setExpirationTime(this.ttlHours + "h")
      .sign(this.secret);

    return { user, token };
  }

  async verifyToken(token: string): Promise<StaffUser | null> {
    try {
      const { payload } = await jwtVerify(token, this.secret);
      const [row] = await this.dbs.db
        .select()
        .from(staffUsers)
        .where(eq(staffUsers.id, String(payload.sub)))
        .limit(1);
      if (!row) return null;
      return {
        id: row.id,
        email: row.email,
        name: row.name,
        role: row.role as StaffUser["role"],
      };
    } catch {
      return null;
    }
  }
}
