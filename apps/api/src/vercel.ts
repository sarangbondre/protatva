import "reflect-metadata";
import type { IncomingMessage, ServerResponse } from "node:http";
import { NestFactory } from "@nestjs/core";
import cookieParser from "cookie-parser";
import { AppModule } from "./app.module";

/**
 * Serverless entrypoint. `main.ts` stays the entrypoint everywhere else —
 * this one builds the same application and hands Vercel the Express instance
 * underneath it instead of listening on a port.
 *
 * The instance is cached across invocations on a warm container, so the Nest
 * container is built once per cold start rather than once per request. That
 * cold start is the price of not paying for a server: expect a second or two
 * on the first request after a quiet spell.
 */
type Handler = (req: IncomingMessage, res: ServerResponse) => void;

let cached: Promise<Handler> | null = null;

async function boot(): Promise<Handler> {
  const app = await NestFactory.create(AppModule, {
    bodyParser: true,
    // Vercel captures stdout per invocation; the startup banner is noise there.
    logger: ["warn", "error"],
  });

  app.use(cookieParser());
  app.setGlobalPrefix("api");

  // Both frontends reach this through a same-origin proxy, so CORS is only a
  // fallback for anything calling the deployment URL directly.
  app.enableCors({
    origin: [
      process.env.STOREFRONT_ORIGIN ?? "http://localhost:3100",
      process.env.CONSOLE_ORIGIN ?? "http://localhost:5173",
    ],
    credentials: true,
  });

  await app.init();
  return app.getHttpAdapter().getInstance() as Handler;
}

/**
 * Vercel sends every `/api/*` request to this one function through a rewrite,
 * and the path Nest sees is not reliably the path the browser asked for.
 * Observed on a real deployment, a dynamic route arrives with the original
 * path intact and the captured segments appended as a repeated query
 * parameter; a rewrite to a fixed destination may instead arrive as that
 * destination. Vercel documents neither, so rebuild the request path from the
 * capture whenever it is present and leave it alone when it is not. Nest
 * routes on the path, so getting this wrong 404s everything below /api/x.
 */
const CAPTURE = "apiPath";

export function restorePath(url: string): string {
  const parsed = new URL(url, "http://localhost");
  const captured = parsed.searchParams.getAll(CAPTURE);
  if (captured.length === 0) return url;

  parsed.searchParams.delete(CAPTURE);
  const query = parsed.searchParams.toString();
  // Repeated params are one segment each; a single param may hold the lot.
  const path = captured.join("/").replace(/^\/+/, "");
  return "/api/" + path + (query ? "?" + query : "");
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.url) req.url = restorePath(req.url);

  cached ??= boot().catch((e) => {
    // A failed boot must not be cached, or every later invocation on this
    // container replays the same error with no way back.
    cached = null;
    throw e;
  });
  (await cached)(req, res);
}
