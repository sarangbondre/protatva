import { z } from "zod";
export declare const staffLoginInput: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
}, {
    email: string;
    password: string;
}>;
export type StaffLoginInput = z.infer<typeof staffLoginInput>;
export declare const staffRole: z.ZodEnum<["admin", "ops", "support", "marketing", "finance"]>;
export type StaffRole = z.infer<typeof staffRole>;
export declare const staffUser: z.ZodObject<{
    id: z.ZodString;
    email: z.ZodString;
    name: z.ZodString;
    role: z.ZodEnum<["admin", "ops", "support", "marketing", "finance"]>;
}, "strip", z.ZodTypeAny, {
    email: string;
    id: string;
    name: string;
    role: "admin" | "ops" | "support" | "marketing" | "finance";
}, {
    email: string;
    id: string;
    name: string;
    role: "admin" | "ops" | "support" | "marketing" | "finance";
}>;
export type StaffUser = z.infer<typeof staffUser>;
