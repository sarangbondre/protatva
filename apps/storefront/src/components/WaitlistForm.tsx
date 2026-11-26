"use client";

import { useState } from "react";
import { waitlistSignupInput } from "@protatva/contracts";
import { ApiError, post } from "@/lib/api";

type Step = "details" | "code" | "done";

export function WaitlistForm() {
  const [step, setStep] = useState<Step>("details");
  const [leadId, setLeadId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[] | undefined>>({});

  async function submitDetails(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setFieldErrors({});

    const form = new FormData(e.currentTarget);
    const candidate = {
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      phone: String(form.get("phone") ?? ""),
      consent: form.get("consent") === "on",
      source: typeof window !== "undefined" ? window.location.pathname : undefined,
    };

    // Validate against the same schema the API uses, so the round trip only
    // happens once the input is already well-formed.
    const parsed = waitlistSignupInput.safeParse(candidate);
    if (!parsed.success) {
      setFieldErrors(parsed.error.flatten().fieldErrors);
      setBusy(false);
      return;
    }

    try {
      const result = await post<{ leadId: string }>("/waitlist", parsed.data);
      setLeadId(result.leadId);
      setStep("code");
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
        if (err.failure.fields) setFieldErrors(err.failure.fields);
      } else {
        setError("Could not reach the server. Please try again.");
      }
    } finally {
      setBusy(false);
    }
  }

  async function submitCode(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!leadId) return;
    setBusy(true);
    setError(null);

    const code = String(new FormData(e.currentTarget).get("code") ?? "");
    try {
      await post("/waitlist/verify", { leadId, code });
      setStep("done");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not verify that code.");
    } finally {
      setBusy(false);
    }
  }

  if (step === "done") {
    return (
      <div className="rounded-lg border border-moss/30 bg-moss/5 p-6">
        <p className="font-display text-xl text-moss">You are on the list.</p>
        <p className="mt-2 text-sm text-stone">
          We will write once before launch, and again on the day the first products go live.
          Nothing else.
        </p>
      </div>
    );
  }

  if (step === "code") {
    return (
      <form onSubmit={submitCode} className="space-y-4">
        <div>
          <label htmlFor="code" className="block text-sm font-medium">
            Enter the 6-digit code
          </label>
          <p className="mt-1 text-sm text-stone">We sent it to your phone just now.</p>
          <input
            id="code"
            name="code"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            required
            className="mt-2 w-full rounded-md border border-bark/20 bg-white px-3 py-2 font-mono text-lg tracking-[0.3em] outline-none focus:border-moss"
          />
        </div>
        {error ? <p className="text-sm text-clay">{error}</p> : null}
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-md bg-bark px-4 py-3 text-sm font-medium text-paper transition hover:bg-moss disabled:opacity-50"
        >
          {busy ? "Checking…" : "Confirm"}
        </button>
      </form>
    );
  }

  return (
    <form onSubmit={submitDetails} className="space-y-4" noValidate>
      <Field
        id="name"
        label="Name"
        autoComplete="name"
        errors={fieldErrors.name}
      />
      <Field
        id="email"
        label="Email"
        type="email"
        autoComplete="email"
        errors={fieldErrors.email}
      />
      <Field
        id="phone"
        label="Mobile number"
        type="tel"
        autoComplete="tel"
        placeholder="98765 43210"
        errors={fieldErrors.phone}
      />

      <label className="flex items-start gap-3 text-sm text-stone">
        <input
          type="checkbox"
          name="consent"
          className="mt-1 h-4 w-4 rounded border-bark/30 accent-moss"
        />
        <span>
          I would like Protatva to contact me about the launch by email and WhatsApp.
          {fieldErrors.consent ? (
            <span className="mt-1 block text-clay">{fieldErrors.consent[0]}</span>
          ) : null}
        </span>
      </label>

      {error ? <p className="text-sm text-clay">{error}</p> : null}

      <button
        type="submit"
        disabled={busy}
        className="w-full rounded-md bg-bark px-4 py-3 text-sm font-medium text-paper transition hover:bg-moss disabled:opacity-50"
      >
        {busy ? "Sending…" : "Join the list"}
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  errors,
  ...rest
}: {
  id: string;
  label: string;
  errors?: string[];
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        name={id}
        required
        aria-invalid={errors ? true : undefined}
        className="mt-1 w-full rounded-md border border-bark/20 bg-white px-3 py-2 outline-none focus:border-moss"
        {...rest}
      />
      {errors ? <p className="mt-1 text-sm text-clay">{errors[0]}</p> : null}
    </div>
  );
}
