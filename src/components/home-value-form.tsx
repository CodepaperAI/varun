"use client";

import { useState } from "react";
import { ArrowRight, MapPin, Send } from "lucide-react";
import type { HomeValueSubmission } from "@/lib/types";

type Stage = "address" | "details" | "submitting" | "success" | "error";

const initialForm: HomeValueSubmission = {
  address: "",
  name: "",
  phone: "",
  email: "",
  propertyType: "Detached",
  sqftTier: "1500-2000",
  bedrooms: "3",
  timeline: "Just curious",
  notes: "",
  caslConsent: true,
  website: "",
};

export function HomeValueForm() {
  const [stage, setStage] = useState<Stage>("address");
  const [form, setForm] = useState<HomeValueSubmission>(initialForm);
  const [consent, setConsent] = useState(false);
  const [message, setMessage] = useState("");
  const [mailtoFallback, setMailtoFallback] = useState<string | null>(null);

  function update<K extends keyof HomeValueSubmission>(key: K, value: HomeValueSubmission[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function startStepTwo(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (form.address.trim().length < 4) {
      return;
    }
    setStage("details");
  }

  async function submitFull(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!consent) {
      setMessage("Please confirm consent to receive a reply.");
      return;
    }
    setStage("submitting");
    setMessage("");
    setMailtoFallback(null);

    try {
      const response = await fetch("/api/home-value", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, caslConsent: true }),
      });
      const result = (await response.json()) as { ok?: boolean; mailto?: string; message?: string };

      if (!response.ok && response.status !== 202) {
        throw new Error(result.message || "Unable to submit request.");
      }

      setStage("success");
      setMessage(result.message || "Request prepared. Varun will follow up shortly.");
      if (result.mailto) {
        setMailtoFallback(result.mailto);
      }
    } catch (error) {
      setStage("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please call Varun directly.");
    }
  }

  if (stage === "success") {
    return (
      <div className="grid gap-4 rounded-sm border border-brass/40 bg-brass/[0.08] p-7 text-center">
        <p className="eyebrow">Request received</p>
        <h3 className="font-display text-3xl font-normal text-ivory">Thank you.</h3>
        <p className="text-sm font-light text-ivory/80" aria-live="polite">
          {message}
        </p>
        {mailtoFallback ? (
          <a
            href={mailtoFallback}
            className="mx-auto inline-flex h-11 items-center gap-2 rounded-sm border border-brass/60 px-5 text-sm font-medium text-brass transition hover:bg-brass/10"
          >
            Open prefilled email <Send className="h-4 w-4" aria-hidden="true" />
          </a>
        ) : null}
      </div>
    );
  }

  if (stage === "address") {
    return (
      <form onSubmit={startStepTwo} className="grid gap-4" aria-label="Home valuation, step one">
        <p className="eyebrow">Home valuation</p>
        <h3 className="font-display text-3xl font-normal leading-tight text-ivory sm:text-4xl">
          What is your home worth, really?
        </h3>
        <p className="text-sm font-light leading-7 text-ivory/70">
          Start with your address. Step two takes 60 seconds.
        </p>
        <label className="grid gap-2 text-sm font-medium text-ivory/85">
          <span className="form-control">
            <span className="pointer-events-none -mb-9 ml-3 flex items-center text-ivory/40">
              <MapPin className="h-4 w-4" aria-hidden="true" />
            </span>
            <input
              required
              autoComplete="street-address"
              placeholder="Street address, city"
              value={form.address}
              onChange={(event) => update("address", event.target.value)}
              className="!pl-9"
            />
          </span>
        </label>
        <button
          type="submit"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-ivory px-5 text-sm font-medium text-ink-1 transition hover:bg-brass hover:text-ivory"
        >
          Continue <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>
    );
  }

  const submitting = stage === "submitting";

  return (
    <form onSubmit={submitFull} className="grid gap-4" aria-label="Home valuation, step two">
      <div className="honeypot" aria-hidden="true">
        <label>
          Leave this field empty
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={form.website ?? ""}
            onChange={(event) => update("website", event.target.value)}
          />
        </label>
      </div>

      <div className="flex items-center justify-between">
        <p className="eyebrow">Step 2 of 2</p>
        <button
          type="button"
          onClick={() => setStage("address")}
          className="text-xs uppercase tracking-luxe text-ivory/50 hover:text-brass"
        >
          Edit address
        </button>
      </div>

      <p className="text-sm font-light text-ivory/70">
        Valuing <span className="text-ivory">{form.address}</span>
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name">
          <input required value={form.name} onChange={(event) => update("name", event.target.value)} />
        </Field>
        <Field label="Phone">
          <input
            required
            type="tel"
            value={form.phone}
            onChange={(event) => update("phone", event.target.value)}
          />
        </Field>
      </div>

      <Field label="Email">
        <input
          required
          type="email"
          value={form.email}
          onChange={(event) => update("email", event.target.value)}
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Property type">
          <select
            value={form.propertyType}
            onChange={(event) =>
              update("propertyType", event.target.value as HomeValueSubmission["propertyType"])
            }
          >
            {["Detached", "Semi-Detached", "Townhouse", "Condo", "Other"].map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </Field>
        <Field label="Approximate sqft">
          <select
            value={form.sqftTier}
            onChange={(event) => update("sqftTier", event.target.value as HomeValueSubmission["sqftTier"])}
          >
            {["<1000", "1000-1500", "1500-2000", "2000-3000", "3000+"].map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Bedrooms">
          <select
            value={form.bedrooms}
            onChange={(event) => update("bedrooms", event.target.value as HomeValueSubmission["bedrooms"])}
          >
            {["1", "2", "3", "4", "5+"].map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </Field>
        <Field label="Timeline">
          <select
            value={form.timeline}
            onChange={(event) =>
              update("timeline", event.target.value as HomeValueSubmission["timeline"])
            }
          >
            {["ASAP", "1-3 months", "3-6 months", "6-12 months", "Just curious"].map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Anything else worth noting?">
        <textarea
          rows={4}
          value={form.notes ?? ""}
          onChange={(event) => update("notes", event.target.value)}
        />
      </Field>

      <label className="flex items-start gap-3 text-xs font-light leading-6 text-ivory/65">
        <input
          type="checkbox"
          required
          checked={consent}
          onChange={(event) => setConsent(event.target.checked)}
          className="mt-1 h-4 w-4 accent-brass"
        />
        <span>
          I consent to {""}<strong className="font-medium text-ivory/85">Varun Kalia</strong> contacting me
          about my home valuation by phone or email. I can withdraw consent at any time.
        </span>
      </label>

      <button
        type="submit"
        disabled={submitting || !consent}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-ivory px-5 text-sm font-medium text-ink-1 transition hover:bg-brass hover:text-ivory disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        {submitting ? "Sending..." : "Request my valuation"}
      </button>

      {message ? (
        <p
          aria-live="polite"
          className={
            stage === "error"
              ? "text-sm font-medium text-red-300"
              : "text-sm font-medium text-brass"
          }
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactElement }) {
  return (
    <label className="grid gap-2 text-sm font-medium text-ivory/85">
      {label}
      <span className="form-control">{children}</span>
    </label>
  );
}
