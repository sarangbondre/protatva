import { Module } from "@nestjs/common";
import { IdentityModule } from "../identity/identity.module";
import { NotificationsModule } from "../notifications/notifications.module";
import { WaitlistAdminController, WaitlistPublicController } from "./waitlist.controller";
import { WaitlistService } from "./waitlist.service";

/**
 * Depends on identity (OTP) and notifications (message intent) through their
 * exported services — never through their tables.
 */
@Module({
  imports: [IdentityModule, NotificationsModule],
  controllers: [WaitlistPublicController, WaitlistAdminController],
  providers: [WaitlistService],
  exports: [WaitlistService],
})
export class WaitlistModule {}
