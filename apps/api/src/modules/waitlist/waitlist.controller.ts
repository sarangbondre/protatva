import { Body, Controller, Get, Header, Post, Query, UseGuards, UsePipes } from "@nestjs/common";
import {
  leadListQuery,
  waitlistSignupInput,
  waitlistVerifyInput,
  type LeadListQuery,
  type WaitlistSignupInput,
  type WaitlistVerifyInput,
} from "@protatva/contracts";
import { ZodValidationPipe } from "../../common/zod-validation.pipe";
import { StaffAuthGuard } from "../identity/staff-auth.guard";
import { WaitlistService } from "./waitlist.service";

/** Public endpoints — the storefront calls these. */
@Controller("waitlist")
export class WaitlistPublicController {
  constructor(private readonly waitlist: WaitlistService) {}

  @Post()
  @UsePipes(new ZodValidationPipe(waitlistSignupInput))
  signup(@Body() body: WaitlistSignupInput) {
    return this.waitlist.signup(body);
  }

  @Post("verify")
  @UsePipes(new ZodValidationPipe(waitlistVerifyInput))
  verify(@Body() body: WaitlistVerifyInput) {
    return this.waitlist.verify(body);
  }
}

/** Console endpoints — staff session required. */
@Controller("admin/leads")
@UseGuards(StaffAuthGuard)
export class WaitlistAdminController {
  constructor(private readonly waitlist: WaitlistService) {}

  @Get()
  list(@Query(new ZodValidationPipe(leadListQuery)) query: LeadListQuery) {
    return this.waitlist.list(query);
  }

  @Get("export.csv")
  @Header("Content-Type", "text/csv; charset=utf-8")
  @Header("Content-Disposition", 'attachment; filename="protatva-waitlist.csv"')
  export() {
    return this.waitlist.exportCsv();
  }
}
