import { Queue, Worker } from "bullmq";
import { drizzle } from "drizzle-orm/node-postgres";
import Redis from "ioredis";
import pg from "pg";
import type { Envelope } from "@protatva/events";
import { config } from "./config";
import { dispatch } from "./consumers/index";
import { OutboxRelay } from "./relay";

async function main() {
  const pool = new pg.Pool({ connectionString: config.databaseUrl, max: 5 });
  const db = drizzle(pool);

  // BullMQ needs this setting; a shared connection is fine for the queue.
  const connection = new Redis(config.redisUrl, { maxRetriesPerRequest: null });
  const redis = new Redis(config.redisUrl);

  const queue = new Queue(config.queueName, { connection });

  const relay = new OutboxRelay(db, queue);
  relay.start();
  console.log("[worker] outbox relay started (every " + config.relayIntervalMs + "ms)");

  const worker = new Worker<Envelope>(
    config.queueName,
    async (job) => {
      await dispatch(job.data, { redis });
    },
    { connection, concurrency: 5 },
  );

  worker.on("failed", (job, err) => {
    console.error("[worker] " + (job?.name ?? "job") + " failed:", err.message);
  });
  worker.on("completed", (job) => {
    console.log("[worker] handled " + job.name);
  });

  console.log("[worker] consuming " + config.queueName);

  const shutdown = async (signal: string) => {
    console.log("\n[worker] " + signal + " — draining");
    await relay.stop();
    await worker.close();
    await queue.close();
    await connection.quit();
    await redis.quit();
    await pool.end();
    process.exit(0);
  };
  process.on("SIGINT", () => void shutdown("SIGINT"));
  process.on("SIGTERM", () => void shutdown("SIGTERM"));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
