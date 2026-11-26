import { z } from "zod";
/** Indian mobile number, stored and transported as E.164 (+91XXXXXXXXXX). */
export declare const phoneSchema: z.ZodEffects<z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, string, string>, string, string>;
export declare const emailSchema: z.ZodString;
export declare const paginationSchema: z.ZodObject<{
    limit: z.ZodDefault<z.ZodNumber>;
    cursor: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    limit: number;
    cursor?: string | undefined;
}, {
    limit?: number | undefined;
    cursor?: string | undefined;
}>;
export type Pagination = z.infer<typeof paginationSchema>;
export type ApiError = {
    statusCode: number;
    code: string;
    message: string;
};
