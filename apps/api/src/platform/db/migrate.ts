import { config as loadEnv } from "dotenv";
import path from "node:path";
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import pg from "pg";

// The .env lives at the repo root, two levels above this app.
loadEnv({ path: path.resolve(process.cwd(), "../../.env") });
loadEnv();

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");

  const pool = new pg.Pool({ connectionString: url });

  // drizzle-kit emits CREATE SCHEMA for every pgSchema() in the barrel, so the
  // migrations create the schemas as well as the tables. Nothing to do here.
  await migrate(drizzle(pool), { migrationsFolder: "./drizzle" });

  await pool.end();
  console.log("migrations applied");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
