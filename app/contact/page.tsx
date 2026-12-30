"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Loader2,
  Mail,
  MapPin,
} from "lucide-react";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

type FormStatus = "idle" | "submitting" | "success" | "error";

// Keep these exact keys: the existing /api/contact route receives this payload.
type ContactFormData = {
  name: string;
  email: string;
  business: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
};

const initialFormData: ContactFormData = {
  name: "",
  email: "",
  business: "",
  service: "",
  budget: "",
  timeline: "",
  message: "",
};

const serviceOptions = [
  { value: "New website", label: "New website" },
  { value: "Ecommerce store", label: "E-commerce store" },
  { value: "Website redesign", label: "Website redesign" },
  { value: "Landing page", label: "Landing page" },
  { value: "Admin dashboard", label: "Admin dashboard" },
  { value: "Customer portal", label: "Customer portal" },
  { value: "Business automation", label: "Business automation" },
  { value: "SEO / digital growth", label: "SEO / digital growth" },
  { value: "Google or Meta ads", label: "Google or Meta ads" },
  { value: "Website maintenance", label: "Website maintenance" },
  { value: "Not sure yet", label: "Not sure yet" },
];

// Existing option values are retained for API and analytics compatibility.
const budgetOptions = [
  { value: "$500 - $1,500", label: "Around $500 – $1,500" },
  { value: "$1,500 - $3,000", label: "$1,500 – $3,000" },
  { value: "$3,000 - $5,000", label: "$3,000 – $5,000" },
  { value: "$5,000 - $10,000", label: "$5,000 – $10,000" },
  { value: "$10,000+", label: "$10,000+" },
  { value: "Let’s discuss", label: "Let's discuss" },
];

const timelineOptions = [
  { value: "Immediately", label: "Immediately" },
  { value: "Within 1 month", label: "Within 1 month" },
  { value: "1 - 3 months", label: "1–3 months" },
  { value: "3+ months", label: "3+ months" },
  { value: "Just exploring", label: "Just exploring" },
];

const textFields = [
  { name: "name", label: "Your name", type: "text", placeholder: "Jane Smith", autoComplete: "name", required: true },
  { name: "email", label: "Email address", type: "email", placeholder: "hello@business.com", autoComplete: "email", required: true },
  { name: "business", label: "Business or brand", type: "text", placeholder: "Your business name", autoComplete: "organization", required: false },
] as const;

const selectFields = [
  { name: "service", label: "What do you need?", placeholder: "Select a service", options: serviceOptions },
  { name: "budget", label: "Estimated budget", placeholder: "Select a range", options: budgetOptions },
  { name: "timeline", label: "Ideal timeline", placeholder: "Select a timeline", options: timelineOptions },
] as const;

const inputStyle =
  "w-full min-w-0 min-h-[48px] rounded-xl border border-[#d3dfe5] bg-white px-4 py-3 text-base text-[#17191d] outline-none transition-colors placeholder:text-[#7c8790] focus:border-[#315772] focus:ring-2 focus:ring-[#315772]/15 disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm";

const labelStyle = "mb-2 block text-sm font-semibold text-[#394750]";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315772]";
const primary = "group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#315772] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#24445d] " + focus;
const secondary = "group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border border-[#ccdce4] bg-white/90 px-6 py-3 text-sm font-semibold text-[#17191d] transition-colors hover:border-[#315772] " + focus;

export default function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");
  const submittingRef = useRef(false);
  const isSubmitting = status === "submitting";

  function updateField(field: keyof ContactFormData, value: string) {
    setFormData((current) => ({ ...current, [field]: value }));
    if (status === "success" || status === "error") {
      setStatus("idle");
      setFeedback("");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Prevent duplicate requests from rapid clicks.
    if (submittingRef.current) return;
    submittingRef.current = true;

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = (await response.json().catch(() => null)) as {
        success?: boolean;
        error?: string;
      } | null;

      if (!response.ok || result?.success === false || result === null) {
        throw new Error(result?.error || "Your inquiry could not be sent. Please try again.");
      }

      // Preserve the existing Meta Lead event. A tracking failure must never
      // cause a successfully submitted inquiry to appear unsuccessful.
      try {
        if (typeof window !== "undefined" && typeof window.fbq === "function") {
          window.fbq("track", "Lead", {
            content_name: "Jovavo Project Inquiry",
            content_category: formData.service || "Project Inquiry",
          });
        }
      } catch {
        // The inquiry has already been accepted; analytics is non-blocking.
      }

      setStatus("success");
      setFeedback("Your proposal request was sent successfully. We will get back to you as soon as possible, usually within 24–48 hours.");
      setFormData(initialFormData);
    } catch (error) {
      setStatus("error");
      setFeedback(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally {
      submittingRef.current = false;
    }
  }

  return (
    <main className="relative isolate min-h-screen overflow-x-clip bg-white font-sans text-[#17191d] antialiased">
      {/* Same light, tech-inspired background as Services and Pricing. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[540px]"
        style={{
          background: "radial-gradient(ellipse at 5% 5%,#e2f0fa 0%,transparent 50%),radial-gradient(ellipse at 95% 15%,#ece2f6 0%,transparent 48%),radial-gradient(ellipse at 65% 60%,#d9eee7 0%,transparent 50%),linear-gradient(180deg,#f7fbfc,white)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[460px] opacity-40 [background-image:linear-gradient(to_right,#31577212_1px,transparent_1px),linear-gradient(to_bottom,#31577212_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />

      <section className="mx-auto w-full max-w-[1440px] px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-32 lg:px-16">
        {/* Short introduction, no repeated CTA above the form. */}
        <header className="mb-7 grid items-end gap-4 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <h1 className="text-[clamp(2.65rem,4.8vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.065em]">
            Let’s build something
            <span className="block bg-gradient-to-r from-[#315772] via-[#225d52] to-[#65517b] bg-clip-text text-transparent">
              for your business.
            </span>
          </h1>
          <p className="max-w-lg text-base leading-relaxed text-[#515a65] sm:text-lg">
            Tell us what you’re looking for. We’ll review your needs, confirm the scope, and help you find the right next step.
          </p>
        </header>

        <div className="grid items-start gap-5 lg:grid-cols-[1.3fr_0.7fr] lg:gap-7">
          {/* Inquiry form is shown first on mobile. */}
          <form
            onSubmit={handleSubmit}
            aria-busy={isSubmitting}
            className="min-w-0 rounded-[22px] border border-[#dce7eb] bg-white p-5 shadow-[0_10px_36px_rgba(45,65,85,0.06)] sm:p-7 lg:p-8"
          >
            <div className="mb-5 border-b border-[#e4eaf0] pb-4">
              <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Request a proposal</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#515a65]">
                Fields marked * are required. No payment or appointment is needed to submit.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {textFields.map((field) => (
                <div key={field.name} className="min-w-0">
                  <label htmlFor={field.name} className={labelStyle}>
                    {field.label}{field.required ? " *" : ""}
                    {!field.required && <span className="font-normal text-[#62666d]"> (optional)</span>}
                  </label>
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    placeholder={field.placeholder}
                    autoComplete={field.autoComplete}
                    required={field.required}
                    disabled={isSubmitting}
                    value={formData[field.name]}
                    onChange={(event) => updateField(field.name, event.target.value)}
                    className={inputStyle}
                  />
                </div>
              ))}

              {selectFields.map((field) => (
                <div key={field.name} className="min-w-0">
                  <label htmlFor={field.name} className={labelStyle}>{field.label} *</label>
                  <div className="relative">
                    <select
                      id={field.name}
                      name={field.name}
                      required
                      disabled={isSubmitting}
                      value={formData[field.name]}
                      onChange={(event) => updateField(field.name, event.target.value)}
                      className={`${inputStyle} appearance-none pr-10 ${formData[field.name] ? "text-[#17191d]" : "text-[#647180]"}`}
                    >
                      <option value="" disabled>{field.placeholder}</option>
                      {field.options.map((option) => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                      ))}
                    </select>
                    <ChevronDown
                      size={16}
                      strokeWidth={1.7}
                      aria-hidden="true"
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#647180]"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4">
              <label htmlFor="message" className={labelStyle}>Tell us about your project *</label>
              <textarea
                id="message"
                name="message"
                placeholder="Tell us about your business, what you need, and any goals for your website."
                rows={5}
                required
                disabled={isSubmitting}
                value={formData.message}
                onChange={(event) => updateField("message", event.target.value)}
                className={`${inputStyle} resize-y`}
                aria-describedby="message-help"
              />
              <p id="message-help" className="mt-1.5 text-xs leading-relaxed text-[#62666d]">
                Already took the estimate quiz? You can include your estimate and chosen features here.
              </p>
            </div>

            {feedback && (
              <div
                role={status === "error" ? "alert" : "status"}
                aria-live={status === "error" ? "assertive" : "polite"}
                className={`mt-4 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm leading-relaxed ${
                  status === "success"
                    ? "border-[#b4d8cc] bg-[#edf8f3] text-[#225d52]"
                    : "border-[#e9c6c6] bg-[#fff5f5] text-[#9b3434]"
                }`}
              >
                {status === "success" && <CheckCircle2 size={18} className="mt-0.5 shrink-0" aria-hidden="true" />}
                <p>{feedback}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className={`${primary} mt-5 w-full min-h-[50px] disabled:cursor-not-allowed disabled:opacity-65`}
            >
              {isSubmitting ? (
                <>Sending your request <Loader2 size={17} className="animate-spin" aria-hidden="true" /></>
              ) : (
                <>Request a Proposal <ArrowUpRight size={17} strokeWidth={1.7} aria-hidden="true" className="transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" /></>
              )}
            </button>
            <p className="mt-3 text-center text-xs text-[#62666d]">Free inquiry. No commitment.</p>
          </form>

          {/* Contact information and an alternative for undecided visitors. */}
          <aside className="min-w-0 space-y-4 lg:sticky lg:top-24">
            <div className="rounded-[22px] border border-[#dce7eb] bg-white p-5 sm:p-6">
              <h2 className="text-xl font-semibold tracking-tight">Get in touch</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#515a65]">
                Have a question before starting? Reach out directly.
              </p>

              <div className="mt-4 divide-y divide-[#e4eaf0]">
                <a href="mailto:contact@jovavo.com" className={`group flex min-w-0 items-center gap-3 rounded-md py-3 ${focus}`}>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#c5dce9] bg-[#e2f0fa] text-[#315772]">
                    <Mail size={19} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">Email</p>
                    <p className="break-all text-sm text-[#515a65] group-hover:text-[#315772]">contact@jovavo.com</p>
                  </div>
                </a>
                <div className="flex items-center gap-3 py-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#b4d8cc] bg-[#cfece3] text-[#225d52]">
                    <MapPin size={19} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">Based in</p>
                    <p className="text-sm text-[#515a65]">New York, NY</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 pt-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#d9cce9] bg-[#ece2f6] text-[#65517b]">
                    <Clock size={19} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">Response time</p>
                    <p className="text-sm text-[#515a65]">Usually within 24–48 hours</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[22px] border border-[#b4d8cc] bg-gradient-to-br from-[#e2f0fa] via-[#edf8f3] to-[#f4f0fa] p-5 sm:p-6">
              <h2 className="text-xl font-semibold tracking-tight">Not sure where to start?</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#515a65]">
                Custom websites start at <strong className="text-[#17191d]">$499</strong>. Answer a few questions to find the right starting package for your business.
              </p>
              <Link href="/estimate" className={`${primary} mt-4 w-full`}>
                Get a Free Estimate <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/pricing" className={`${secondary} mt-2 w-full`}>View Pricing</Link>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
