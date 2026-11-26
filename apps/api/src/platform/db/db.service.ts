import { Inject, Injectable, OnModuleDestroy } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

export type Db = NodePgDatabase<typeof schema>;

@Injectable()
export class DbService implements OnModuleDestroy {
  readonly pool: Pool;
  readonly db: Db;

  constructor(@Inject(ConfigService) config: ConfigService) {
    const url = config.get<string>("DATABASE_URL");
    if (!url) throw new Error("DATABASE_URL is not set");
    this.pool = new Pool({ connectionString: url, max: 10 });
    this.db = drizzle(this.pool, { schema });
  }

  /**
   * Run work inside one transaction. Pass the transaction handle to the
   * outbox so the event and the state change commit together.
   */
  transaction<T>(fn: (tx: Db) => Promise<T>): Promise<T> {
    return this.db.transaction(fn as never) as Promise<T>;
  }

  async onModuleDestroy() {
    await this.pool.end();
  }
}
