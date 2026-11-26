import {
  type CanActivate,
  type ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import type { Request } from "express";
import { StaffService } from "./staff.service";

export const STAFF_COOKIE = "protatva_staff";

@Injectable()
export class StaffAuthGuard implements CanActivate {
  constructor(private readonly staff: StaffService) {}

  async canActivate(ctx: ExecutionContext): Promise<boolean> {
    const req = ctx.switchToHttp().getRequest<Request & { staff?: unknown }>();
    const header = req.headers.authorization;
    const token = header?.startsWith("Bearer ")
      ? header.slice(7)
      : (req.cookies as Record<string, string> | undefined)?.[STAFF_COOKIE];

    if (!token) {
      throw new UnauthorizedException({ code: "no_session", message: "Sign in to continue" });
    }
    const user = await this.staff.verifyToken(token);
    if (!user) {
      throw new UnauthorizedException({ code: "bad_session", message: "Sign in again" });
    }
    req.staff = user;
    return true;
  }
}
