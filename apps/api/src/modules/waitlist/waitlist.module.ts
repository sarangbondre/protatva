import { Module } from "@nestjs/common";
import { IdentityModule } from "../identity/identity.module";
import { NotificationsModule } from "../notifications/notifications.module";
import { WaitlistAdminController, WaitlistPublicController } from "./waitlist.controller";
import { WaitlistService } from "./waitlist.service";

/**
 * Depends on other modules through their exported services — never through
 * their tables. Identity is here for StaffAuthGuard on the console endpoints;
 * the public signup no longer needs it, because the waiting list does not
 * verify a contact with a one-time code.
 */
@Module({
  imports: [IdentityModule, NotificationsModule],
  controllers: [WaitlistPublicController, WaitlistAdminController],
  providers: [WaitlistService],
  exports: [WaitlistService],
})
export class WaitlistModule {}
