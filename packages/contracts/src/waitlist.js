"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.leadListResult = exports.leadListQuery = exports.lead = exports.leadStatus = exports.waitlistVerifyInput = exports.waitlistSignupInput = void 0;
const zod_1 = require("zod");
const common_js_1 = require("./common.js");
exports.waitlistSignupInput = zod_1.z.object({
    name: zod_1.z.string().trim().min(2).max(80),
    email: common_js_1.emailSchema,
    phone: common_js_1.phoneSchema,
    source: zod_1.z.string().trim().max(60).optional(),
    consent: zod_1.z.literal(true, {
        errorMap: () => ({ message: "Consent is required to join the list" }),
    }),
});
exports.waitlistVerifyInput = zod_1.z.object({
    leadId: zod_1.z.string().uuid(),
    code: zod_1.z.string().trim().regex(/^\d{6}$/, "Enter the 6-digit code"),
});
exports.leadStatus = zod_1.z.enum(["pending", "verified", "unsubscribed"]);
exports.lead = zod_1.z.object({
    id: zod_1.z.string().uuid(),
    name: zod_1.z.string(),
    email: zod_1.z.string(),
    phone: zod_1.z.string(),
    status: exports.leadStatus,
    source: zod_1.z.string().nullable(),
    createdAt: zod_1.z.string(),
    verifiedAt: zod_1.z.string().nullable(),
});
exports.leadListQuery = zod_1.z.object({
    q: zod_1.z.string().trim().max(120).optional(),
    status: exports.leadStatus.optional(),
    limit: zod_1.z.coerce.number().int().min(1).max(200).default(50),
    offset: zod_1.z.coerce.number().int().min(0).default(0),
});
exports.leadListResult = zod_1.z.object({
    items: zod_1.z.array(exports.lead),
    total: zod_1.z.number(),
});
//# sourceMappingURL=waitlist.js.map