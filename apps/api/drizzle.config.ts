import { config as loadEnv } from "dotenv";
import path from "node:path";
import type { Config } from "drizzle-kit";

loadEnv({ path: path.resolve(process.cwd(), "../../.env") });
loadEnv();

export default {
  schema: "./src/platform/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: { url: process.env.DATABASE_URL! },
  schemaFilter: ["platform", "identity", "waitlist"],
} satisfies Config;
