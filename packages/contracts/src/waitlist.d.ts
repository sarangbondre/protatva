import { z } from "zod";
export declare const waitlistSignupInput: z.ZodObject<{
    name: z.ZodString;
    email: z.ZodString;
    phone: z.ZodEffects<z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, string, string>, string, string>;
    source: z.ZodOptional<z.ZodString>;
    consent: z.ZodLiteral<true>;
}, "strip", z.ZodTypeAny, {
    email: string;
    name: string;
    phone: string;
    consent: true;
    source?: string | undefined;
}, {
    email: string;
    name: string;
    phone: string;
    consent: true;
    source?: string | undefined;
}>;
export type WaitlistSignupInput = z.infer<typeof waitlistSignupInput>;
export declare const waitlistVerifyInput: z.ZodObject<{
    leadId: z.ZodString;
    code: z.ZodString;
}, "strip", z.ZodTypeAny, {
    code: string;
    leadId: string;
}, {
    code: string;
    leadId: string;
}>;
export type WaitlistVerifyInput = z.infer<typeof waitlistVerifyInput>;
export declare const leadStatus: z.ZodEnum<["pending", "verified", "unsubscribed"]>;
export type LeadStatus = z.infer<typeof leadStatus>;
export declare const lead: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    email: z.ZodString;
    phone: z.ZodString;
    status: z.ZodEnum<["pending", "verified", "unsubscribed"]>;
    source: z.ZodNullable<z.ZodString>;
    createdAt: z.ZodString;
    verifiedAt: z.ZodNullable<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    status: "pending" | "verified" | "unsubscribed";
    email: string;
    id: string;
    name: string;
    phone: string;
    source: string | null;
    createdAt: string;
    verifiedAt: string | null;
}, {
    status: "pending" | "verified" | "unsubscribed";
    email: string;
    id: string;
    name: string;
    phone: string;
    source: string | null;
    createdAt: string;
    verifiedAt: string | null;
}>;
export type Lead = z.infer<typeof lead>;
export declare const leadListQuery: z.ZodObject<{
    q: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodEnum<["pending", "verified", "unsubscribed"]>>;
    limit: z.ZodDefault<z.ZodNumber>;
    offset: z.ZodDefault<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    limit: number;
    offset: number;
    status?: "pending" | "verified" | "unsubscribed" | undefined;
    q?: string | undefined;
}, {
    limit?: number | undefined;
    status?: "pending" | "verified" | "unsubscribed" | undefined;
    q?: string | undefined;
    offset?: number | undefined;
}>;
export type LeadListQuery = z.infer<typeof leadListQuery>;
export declare const leadListResult: z.ZodObject<{
    items: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        email: z.ZodString;
        phone: z.ZodString;
        status: z.ZodEnum<["pending", "verified", "unsubscribed"]>;
        source: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodString;
        verifiedAt: z.ZodNullable<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        status: "pending" | "verified" | "unsubscribed";
        email: string;
        id: string;
        name: string;
        phone: string;
        source: string | null;
        createdAt: string;
        verifiedAt: string | null;
    }, {
        status: "pending" | "verified" | "unsubscribed";
        email: string;
        id: string;
        name: string;
        phone: string;
        source: string | null;
        createdAt: string;
        verifiedAt: string | null;
    }>, "many">;
    total: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    items: {
        status: "pending" | "verified" | "unsubscribed";
        email: string;
        id: string;
        name: string;
        phone: string;
        source: string | null;
        createdAt: string;
        verifiedAt: string | null;
    }[];
    total: number;
}, {
    items: {
        status: "pending" | "verified" | "unsubscribed";
        email: string;
        id: string;
        name: string;
        phone: string;
        source: string | null;
        createdAt: string;
        verifiedAt: string | null;
    }[];
    total: number;
}>;
export type LeadListResult = z.infer<typeof leadListResult>;
