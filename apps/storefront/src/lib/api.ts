const CONFIGURED = process.env.NEXT_PUBLIC_API_URL;

/**
 * In development the API is assumed to be on its usual port. In production it
 * has to be stated, because a deploy without a backend — the storefront alone
 * on a static host, say — should say so rather than quietly post to a machine
 * that is not there.
 */
const BASE =
  CONFIGURED ?? (process.env.NODE_ENV === "production" ? "" : "http://localhost:4000");

/** False when this build has no API behind it; the UI offers email instead. */
export const apiReady = BASE.length > 0;

export type ApiFailure = {
  code: string;
  message: string;
  fields?: Record<string, string[] | undefined>;
};

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly failure: ApiFailure,
  ) {
    super(failure.message);
  }
}

export async function post<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(BASE + "/api" + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(body),
  });

  const text = await res.text();
  const data: unknown = text ? JSON.parse(text) : null;

  if (!res.ok) {
    const d = (data ?? {}) as Record<string, unknown>;
    throw new ApiError(res.status, {
      code: typeof d.code === "string" ? d.code : "request_failed",
      message:
        typeof d.message === "string" ? d.message : "Something went wrong. Please try again.",
      fields: d.fields as ApiFailure["fields"],
    });
  }

  return data as T;
}
