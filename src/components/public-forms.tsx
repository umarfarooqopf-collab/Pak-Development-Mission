"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { AVAILABILITY, VOLUNTEER_INTERESTS, validateContact, validateVolunteer } from "@/lib/validation";

type Errors = Record<string, string>;
type State = { status: "idle" | "sending" | "done" | "error"; message?: string; errors: Errors };

const inputClass =
  "w-full border rounded-lg p-3 focus:ring-2 focus:ring-pdm-green focus:border-pdm-green outline-none transition bg-white";

function useSubmit(endpoint: string, validate: (raw: Record<string, unknown>) => { errors: Errors }) {
  const [state, setState] = useState<State>({ status: "idle", errors: {} });
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const raw: Record<string, unknown> = Object.fromEntries(new FormData(form));
    raw.startedAt = startedAt.current;
    const { errors } = validate(raw);
    if (Object.keys(errors).length) {
      setState({ status: "error", message: "Please correct the highlighted fields.", errors });
      form.querySelector<HTMLElement>(`[name="${Object.keys(errors)[0]}"]`)?.focus();
      return;
    }
    setState({ status: "sending", errors: {} });
    try {
      const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(raw) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setState({ status: "error", message: data.error || "Something went wrong. Please try again.", errors: data.fields || {} });
        return;
      }
      form.reset();
      setState({ status: "done", errors: {} });
    } catch {
      setState({ status: "error", message: "Could not reach the server. Check your connection and try again.", errors: {} });
    }
  }
  return { state, onSubmit, reset: () => setState({ status: "idle", errors: {} }) };
}

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-2">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

const cls = (err?: string) => `${inputClass} ${err ? "border-red-400" : "border-gray-300"}`;
const aria = (id: string, err?: string) => (err ? { "aria-invalid": true, "aria-describedby": `${id}-error` } : {});

/** Hidden from people; bots that fill every field reveal themselves. */
function Honeypot() {
  return (
    <div className="absolute -left-[9999px] w-px h-px overflow-hidden" aria-hidden="true">
      <label htmlFor="website">Leave this field empty</label>
      <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

function Success({ title, text, onAgain }: { title: string; text: string; onAgain: () => void }) {
  return (
    <div className="text-center py-8" role="status">
      <CheckCircle2 className="mx-auto text-pdm-green mb-4" size={56} />
      <h3 className="text-2xl font-bold text-pdm-dark mb-2">{title}</h3>
      <p className="text-gray-600 mb-6">{text}</p>
      <button type="button" onClick={onAgain} className="text-sm font-semibold text-pdm-blue hover:underline">
        Send another
      </button>
    </div>
  );
}

function Banner({ state }: { state: State }) {
  if (state.status !== "error" || !state.message) return null;
  return (
    <div className="bg-red-50 text-red-700 p-4 rounded-lg border border-red-200 text-sm" role="alert">
      {state.message}
    </div>
  );
}

export function VolunteerForm() {
  const { state, onSubmit, reset } = useSubmit("/api/volunteer", validateVolunteer);
  const e = state.errors;
  if (state.status === "done") {
    return <Success title="Thank you for volunteering!" text="We have received your application. The PDM team will contact you soon." onAgain={reset} />;
  }
  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-6">
      <Honeypot />
      <Banner state={state} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field id="name" label="Full Name" required error={e.name}>
          <input id="name" name="name" type="text" autoComplete="name" maxLength={120} className={cls(e.name)} placeholder="Your full name" {...aria("name", e.name)} />
        </Field>
        <Field id="email" label="Email Address" required error={e.email}>
          <input id="email" name="email" type="email" autoComplete="email" maxLength={190} className={cls(e.email)} placeholder="your@email.com" {...aria("email", e.email)} />
        </Field>
        <Field id="phone" label="Phone Number" required error={e.phone}>
          <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={20} className={cls(e.phone)} placeholder="+92 300 0000000" {...aria("phone", e.phone)} />
        </Field>
        <Field id="city" label="City / District" error={e.city}>
          <input id="city" name="city" type="text" autoComplete="address-level2" maxLength={100} className={cls(e.city)} placeholder="e.g. Peshawar" {...aria("city", e.city)} />
        </Field>
        <Field id="interest" label="Area of interest" required error={e.interest}>
          <select id="interest" name="interest" defaultValue="" className={cls(e.interest)} {...aria("interest", e.interest)}>
            <option value="" disabled>
              Choose one
            </option>
            {VOLUNTEER_INTERESTS.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </Field>
        <Field id="availability" label="Availability" error={e.availability}>
          <select id="availability" name="availability" defaultValue="" className={cls(e.availability)} {...aria("availability", e.availability)}>
            <option value="">Choose one</option>
            {AVAILABILITY.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field id="message" label="Why do you want to join us?" error={e.message}>
        <textarea id="message" name="message" rows={4} maxLength={3000} className={cls(e.message)} placeholder="Tell us about yourself and your motivation..." {...aria("message", e.message)} />
      </Field>
      <button
        type="submit"
        disabled={state.status === "sending"}
        className="w-full bg-pdm-green hover:bg-green-600 disabled:opacity-70 text-white font-bold py-3 px-4 rounded-lg transition shadow flex justify-center items-center gap-2"
      >
        {state.status === "sending" && <Loader2 className="animate-spin" size={18} />}
        {state.status === "sending" ? "Sending…" : "Submit Registration"}
      </button>
      <p className="text-xs text-gray-400 text-center">Your details are only used by PDM to contact you about volunteering.</p>
    </form>
  );
}

export function ContactForm() {
  const { state, onSubmit, reset } = useSubmit("/api/contact", validateContact);
  const e = state.errors;
  if (state.status === "done") {
    return <Success title="Message sent" text="Thank you for contacting PDM. We will reply as soon as possible." onAgain={reset} />;
  }
  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-5">
      <Honeypot />
      <Banner state={state} />
      <Field id="name" label="Name" required error={e.name}>
        <input id="name" name="name" type="text" autoComplete="name" maxLength={120} className={cls(e.name)} placeholder="Your full name" {...aria("name", e.name)} />
      </Field>
      <Field id="email" label="Email" required error={e.email}>
        <input id="email" name="email" type="email" autoComplete="email" maxLength={190} className={cls(e.email)} placeholder="your@email.com" {...aria("email", e.email)} />
      </Field>
      <Field id="phone" label="Phone" error={e.phone}>
        <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={20} className={cls(e.phone)} placeholder="+92 300 0000000" {...aria("phone", e.phone)} />
      </Field>
      <Field id="subject" label="Subject" error={e.subject}>
        <input id="subject" name="subject" type="text" maxLength={160} className={cls(e.subject)} placeholder="What is this about?" {...aria("subject", e.subject)} />
      </Field>
      <Field id="message" label="Message" required error={e.message}>
        <textarea id="message" name="message" rows={5} maxLength={3000} className={cls(e.message)} placeholder="How can we help you?" {...aria("message", e.message)} />
      </Field>
      <button
        type="submit"
        disabled={state.status === "sending"}
        className="w-full bg-pdm-blue hover:bg-pdm-blue/90 disabled:opacity-70 text-white font-bold py-3 px-4 rounded-lg transition shadow flex justify-center items-center gap-2"
      >
        {state.status === "sending" && <Loader2 className="animate-spin" size={18} />}
        {state.status === "sending" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
