import "reflect-metadata";
import { Logger } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import cookieParser from "cookie-parser";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bodyParser: true });

  app.use(cookieParser());
  app.setGlobalPrefix("api");
  // Validation is per-route with ZodValidationPipe against @protatva/contracts,
  // so Nest's class-validator pipe is deliberately not installed.

  // The storefront and the console are separate origins, so CORS is explicit.
  app.enableCors({
    origin: [
      process.env.STOREFRONT_ORIGIN ?? "http://localhost:3100",
      process.env.CONSOLE_ORIGIN ?? "http://localhost:5173",
    ],
    credentials: true,
  });

  const port = Number(process.env.API_PORT ?? 4000);
  await app.listen(port);
  new Logger("bootstrap").log("API listening on http://localhost:" + port + "/api");
}

bootstrap().catch((e) => {
  console.error(e);
  process.exit(1);
});
