"use client";

import { useState } from "react";
import { waitlistSignupInput, type WaitlistSignupResult } from "@protatva/contracts";
import { apiReady, ApiError, post } from "@/lib/api";
import { BRAND } from "@/lib/brand";

/**
 * One field, one tap. It takes a mobile number or an email address and works
 * out which it got; there is no name, no second field and no one-time code,
 * because every extra box is a reason to leave.
 */
export function WaitlistForm({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [done, setDone] = useState<WaitlistSignupResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError(null);

    const candidate = {
      contact: String(new FormData(e.currentTarget).get("contact") ?? ""),
      source: typeof window !== "undefined" ? window.location.pathname : undefined,
    };

    // Validated against the same schema the API uses, so a typo never costs a
    // round trip.
    const parsed = waitlistSignupInput.safeParse(candidate);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "That does not look right");
      setBusy(false);
      return;
    }

    try {
      setDone(await post<WaitlistSignupResult>("/waitlist", parsed.data));
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Could not reach us just now. Try again?",
      );
    } finally {
      setBusy(false);
    }
  }

  const dark = tone === "dark";

  // No backend behind this build. A dead button is worse than no button, so
  // the page offers the thing that does work.
  if (!apiReady) {
    return (
      <div>
        <a
          href={"mailto:" + BRAND.email + "?subject=Keep%20me%20posted"}
          className={
            "inline-block rounded-full px-6 py-3 text-sm font-semibold transition " +
            (dark ? "bg-amber text-bark hover:bg-paper" : "bg-bark text-paper hover:bg-moss")
          }
        >
          Email us to be told first
        </a>
        <p className={"mt-3 text-sm " + (dark ? "text-paper/55" : "text-stone")}>
          Or WhatsApp{" "}
          <a
            href={BRAND.whatsappHref}
            target="_blank"
            rel="noreferrer noopener"
            className="underline underline-offset-4"
          >
            {BRAND.phone}
          </a>
          . The sign-up form arrives with the shop.
        </p>
      </div>
    );
  }

  if (done) {
    return (
      <p
        className={
          "flex items-center gap-3 text-lg font-medium " + (dark ? "text-amber" : "text-moss")
        }
        role="status"
      >
        <span
          className={
            "grid h-8 w-8 shrink-0 place-items-center rounded-full " +
            (dark ? "bg-amber text-bark" : "bg-moss text-paper")
          }
          aria-hidden
        >
          ✓
        </span>
        {done.alreadyOnList
          ? "You are already on the list. We have not forgotten."
          : "You are in. We will send one message, and only when it matters."}
      </p>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="w-full">
      <div
        className={
          "flex items-center gap-2 rounded-full border p-1.5 pl-5 shadow-sm transition focus-within:shadow-md " +
          (dark
            ? "border-paper/25 bg-paper/10 focus-within:border-amber"
            : "border-bark/15 bg-white focus-within:border-moss")
        }
      >
        <label htmlFor="contact" className="sr-only">
          Mobile number or email address
        </label>
        <input
          id="contact"
          name="contact"
          autoComplete="email"
          placeholder="Mobile or email"
          aria-invalid={error ? true : undefined}
          className={
            "min-w-0 flex-1 bg-transparent py-2.5 text-base outline-none " +
            (dark ? "text-paper placeholder:text-paper/50" : "placeholder:text-stone/60")
          }
        />
        <button
          type="submit"
          disabled={busy}
          className={
            "shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition disabled:opacity-60 " +
            (dark
              ? "bg-amber text-bark hover:bg-paper"
              : "bg-bark text-paper hover:bg-moss")
          }
        >
          {busy ? "…" : "Keep me posted"}
        </button>
      </div>

      <p
        className={
          "mt-3 pl-1 text-sm " +
          (error ? "text-clay" : dark ? "text-paper/55" : "text-stone")
        }
        role={error ? "alert" : undefined}
      >
        {error ?? "No spam, no daily newsletter. Two messages, then the launch."}
      </p>
    </form>
  );
}
