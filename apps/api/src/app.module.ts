import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { PlatformModule } from "./platform/platform.module";
import { IdentityModule } from "./modules/identity/identity.module";
import { NotificationsModule } from "./modules/notifications/notifications.module";
import { WaitlistModule } from "./modules/waitlist/waitlist.module";
import { HealthController } from "./common/health.controller";

/**
 * The module registry. Adding a domain module is one line here plus its own
 * folder under src/modules — no other file in the API changes.
 *
 * P0: identity, waitlist, notifications.
 * P1 adds: catalog, cart, orders, payments, customers, shipping, inventory,
 * promotions, media, compliance, cms.
 */
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: [".env.local", ".env", "../../.env"] }),
    PlatformModule,
    IdentityModule,
    NotificationsModule,
    WaitlistModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
