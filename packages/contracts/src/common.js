"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paginationSchema = exports.emailSchema = exports.phoneSchema = void 0;
const zod_1 = require("zod");
/** Indian mobile number, stored and transported as E.164 (+91XXXXXXXXXX). */
exports.phoneSchema = zod_1.z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s-()]/g, ""))
    .refine((v) => /^(\+91)?[6-9]\d{9}$/.test(v), {
    message: "Enter a valid Indian mobile number",
})
    .transform((v) => (v.startsWith("+91") ? v : `+91${v}`));
exports.emailSchema = zod_1.z.string().trim().toLowerCase().email();
exports.paginationSchema = zod_1.z.object({
    limit: zod_1.z.coerce.number().int().min(1).max(200).default(50),
    cursor: zod_1.z.string().optional(),
});
//# sourceMappingURL=common.js.map