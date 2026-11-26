import { Module } from "@nestjs/common";
import { IdentityController } from "./identity.controller";
import { OtpService } from "./otp.service";
import { StaffAuthGuard } from "./staff-auth.guard";
import { StaffService } from "./staff.service";

/**
 * Published interface: OtpService and StaffService. Other modules depend on
 * these; nothing outside identity touches the identity.* tables.
 */
@Module({
  controllers: [IdentityController],
  providers: [OtpService, StaffService, StaffAuthGuard],
  exports: [OtpService, StaffService, StaffAuthGuard],
})
export class IdentityModule {}
