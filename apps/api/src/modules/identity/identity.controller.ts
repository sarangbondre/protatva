import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  Res,
  UnauthorizedException,
  UseGuards,
  UsePipes,
} from "@nestjs/common";
import type { Request, Response } from "express";
import { staffLoginInput, type StaffLoginInput, type StaffUser } from "@protatva/contracts";
import { ZodValidationPipe } from "../../common/zod-validation.pipe";
import { STAFF_COOKIE, StaffAuthGuard } from "./staff-auth.guard";
import { StaffService } from "./staff.service";

@Controller("auth/staff")
export class IdentityController {
  constructor(private readonly staff: StaffService) {}

  @Post("login")
  @UsePipes(new ZodValidationPipe(staffLoginInput))
  async login(@Body() body: StaffLoginInput, @Res({ passthrough: true }) res: Response) {
    const result = await this.staff.login(body.email, body.password);
    if (!result) {
      throw new UnauthorizedException({
        code: "bad_credentials",
        message: "Email or password is wrong",
      });
    }
    res.cookie(STAFF_COOKIE, result.token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: Number(process.env.SESSION_TTL_HOURS ?? 720) * 3600000,
    });
    return { user: result.user };
  }

  @Post("logout")
  logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie(STAFF_COOKIE);
    return { ok: true };
  }

  @Get("me")
  @UseGuards(StaffAuthGuard)
  me(@Req() req: Request & { staff: StaffUser }) {
    return { user: req.staff };
  }
}
