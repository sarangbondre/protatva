import { config as loadEnv } from "dotenv";
import path from "node:path";

// The .env lives at the repo root, two levels above this app.
loadEnv({ path: path.resolve(process.cwd(), "../../.env") });
loadEnv();

function required(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(name + " is not set");
  return v;
}

export const config = {
  databaseUrl: required("DATABASE_URL"),
  redisUrl: process.env.REDIS_URL ?? "redis://localhost:6379",
  queueName: "protatva.events",
  relayIntervalMs: Number(process.env.RELAY_INTERVAL_MS ?? 1000),
  relayBatchSize: Number(process.env.RELAY_BATCH_SIZE ?? 100),
  drivers: {
    sms: process.env.NOTIFY_SMS_DRIVER ?? "log",
    email: process.env.NOTIFY_EMAIL_DRIVER ?? "log",
  },
  msg91: {
    authKey: process.env.MSG91_AUTH_KEY ?? "",
    senderId: process.env.MSG91_SENDER_ID ?? "",
    otpTemplateId: process.env.MSG91_OTP_TEMPLATE_ID ?? "",
  },
  smtpUrl: process.env.SMTP_URL ?? "",
  fromEmail: process.env.FROM_EMAIL ?? "hello@protatvanutrition.com",
};
