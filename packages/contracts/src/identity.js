"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.staffUser = exports.staffRole = exports.staffLoginInput = void 0;
const zod_1 = require("zod");
const common_js_1 = require("./common.js");
exports.staffLoginInput = zod_1.z.object({
    email: common_js_1.emailSchema,
    password: zod_1.z.string().min(8).max(200),
});
exports.staffRole = zod_1.z.enum(["admin", "ops", "support", "marketing", "finance"]);
exports.staffUser = zod_1.z.object({
    id: zod_1.z.string().uuid(),
    email: zod_1.z.string(),
    name: zod_1.z.string(),
    role: exports.staffRole,
});
//# sourceMappingURL=identity.js.map