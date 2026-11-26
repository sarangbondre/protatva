import { Controller, Get } from "@nestjs/common";
import { sql } from "drizzle-orm";
import { DbService } from "../platform/db/db.service";

@Controller("health")
export class HealthController {
  constructor(private readonly dbs: DbService) {}

  @Get()
  async check() {
    let database = "down";
    try {
      await this.dbs.db.execute(sql`select 1`);
      database = "up";
    } catch {
      database = "down";
    }
    return { status: database === "up" ? "ok" : "degraded", database, at: new Date().toISOString() };
  }
}
