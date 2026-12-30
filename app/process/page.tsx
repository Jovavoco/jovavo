import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Code2,
  Compass,
  Headphones,
  LayoutTemplate,
  Rocket,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Our Process | Jovavo",
  description:
    "See how Jovavo plans, designs, develops and launches professional websites, with support available after launch.",
};

const steps = [
  {
    number: "01",
    title: "Discover",
    icon: Compass,
    description: "We learn about your business, audience, goals and website needs, then confirm the project scope.",
    details: ["Business goals", "Audience", "Project scope"],
  },
  {
    number: "02",
    title: "Structure",
    icon: LayoutTemplate,
    description: "We plan the pages, content, navigation and calls to action before design begins.",
    details: ["Sitemap", "Page flow", "Content direction"],
  },
  {
    number: "03",
    title: "Design",
    icon: Sparkles,
    description: "We create a visual direction that fits your brand and works across desktop and mobile.",
    details: ["Visual style", "Responsive layout", "User experience"],
  },
  {
    number: "04",
    title: "Develop",
    icon: Code2,
    description: "We build the approved design into a functional website, with the agreed features and integrations.",
    details: ["Website build", "Integrations", "Mobile optimization"],
  },
  {
    number: "05",
    title: "Launch",
    icon: Rocket,
    description: "We test the website, connect your domain and prepare everything for your public launch.",
    details: ["Testing", "Deployment", "Domain setup"],
  },
  {
    number: "06",
    title: "Support",
    icon: Headphones,
    description: "After launch, ongoing maintenance, updates and digital growth services are available based on your needs.",
    details: ["Maintenance", "Updates", "Growth support"],
  },
];

const palette = [
  {
    border: "border-[#c9dce9]",
    top: "bg-gradient-to-br from-[#e2f0fa] via-[#f3f9fc] to-white",
    icon: "border-[#c5dce9] bg-white/80 text-[#315772]",
    accent: "text-[#315772]",
    number: "border-[#c9dce9] bg-[#f1f8fb] text-[#315772]",
  },
  {
    border: "border-[#b4d8cc]",
    top: "bg-gradient-to-br from-[#cfece3] via-[#eff8f5] to-white",
    icon: "border-[#b4d8cc] bg-white/80 text-[#225d52]",
    accent: "text-[#225d52]",
    number: "border-[#b4d8cc] bg-[#eef8f4] text-[#225d52]",
  },
  {
    border: "border-[#d9cfe8]",
    top: "bg-gradient-to-br from-[#ece2f6] via-[#f8f4fb] to-white",
    icon: "border-[#d9cce9] bg-white/80 text-[#65517b]",
    accent: "text-[#65517b]",
    number: "border-[#d9cfe8] bg-[#f8f4fb] text-[#65517b]",
  },
];

const container = "mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-16";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315772]";
const primary = "group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#315772] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#24445d] " + focus;
const secondary = "group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border border-[#ccdce4] bg-white/90 px-6 py-3 text-sm font-semibold text-[#17191d] transition-colors hover:border-[#315772] " + focus;

function Arrow() {
  return (
    <ArrowUpRight
      size={16}
      strokeWidth={1.7}
      aria-hidden="true"
      className="shrink-0 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
    />
  );
}

export default function ProcessPage() {
  return (
    <main className="min-h-screen bg-white font-sans text-[#17191d] antialiased">
      {/* Overview — matches the Services and Pricing pages. */}
      <section className="relative isolate overflow-hidden border-b border-[#dce7eb] bg-[#f8fcfd] pb-9 pt-28 sm:pb-12 sm:pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background: "radial-gradient(ellipse at 5% 5%,#e2f0fa 0%,transparent 50%),radial-gradient(ellipse at 95% 15%,#ece2f6 0%,transparent 48%),radial-gradient(ellipse at 65% 100%,#d9eee7 0%,transparent 50%),linear-gradient(145deg,#ffffff,#f7fbfc)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-40 [background-image:linear-gradient(to_right,#31577212_1px,transparent_1px),linear-gradient(to_bottom,#31577212_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent)]"
        />

        <div className={container}>
          <div className="grid items-end gap-5 lg:grid-cols-[1fr_0.85fr] lg:gap-12">
            <h1 className="text-[clamp(2.65rem,5.1vw,4.7rem)] font-semibold leading-[1.02] tracking-[-0.065em]">
              From your idea
              <span className="block bg-gradient-to-r from-[#315772] via-[#225d52] to-[#65517b] bg-clip-text text-transparent">to a live website.</span>
            </h1>

            <div>
              <p className="max-w-lg text-base leading-relaxed text-[#515a65] sm:text-lg">
                A clear, collaborative process from understanding your business to designing, developing and launching your website.
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link href="/estimate" className={primary}>
                  Get a Free Estimate <Arrow />
                </Link>
                <a href="#process" className={secondary}>
                  See How It Works <ArrowDown size={16} strokeWidth={1.7} aria-hidden="true" />
                </a>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#515a65]">
                Clear scope and pricing before work begins.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The six phases are presented once, in the order they happen. */}
      <section id="process" aria-labelledby="process-heading" className="scroll-mt-28 py-10 sm:py-14">
        <div className={container}>
          <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 id="process-heading" className="text-[2rem] font-semibold leading-[1.08] tracking-[-0.05em] sm:text-[2.6rem]">
                Six steps. One clear process.
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#515a65] sm:text-base">
                Know what happens at each stage of your project.
              </p>
            </div>
            <Link href="/pricing" className={`group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#315772] hover:underline ${focus}`}>
              View website pricing <Arrow />
            </Link>
          </header>

          <ol className="mt-6 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const tone = palette[index % palette.length];

              return (
                <li
                  key={step.number}
                  className={`flex min-w-0 flex-col overflow-hidden rounded-[20px] border bg-white shadow-[0_8px_26px_rgba(45,65,85,0.045)] ${tone.border}`}
                >
                  <div className={`flex flex-1 flex-col p-5 sm:p-6 ${tone.top}`}>
                    <div className="flex items-center justify-between gap-3">
                      <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl border ${tone.icon}`}>
                        <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
                      </span>
                      <span className={`rounded-full border px-3 py-1.5 text-xs font-semibold tabular-nums ${tone.number}`}>
                        Step {step.number}
                      </span>
                    </div>
                    <h3 className="mt-4 text-[1.5rem] font-semibold tracking-[-0.045em]">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#515a65] sm:text-[15px]">
                      {step.description}
                    </p>
                  </div>

                  <ul className="grid gap-2.5 border-t border-[#e4eaf0] px-5 py-4 sm:px-6">
                    {step.details.map((detail) => (
                      <li key={detail} className="flex items-center gap-2.5 text-sm leading-snug text-[#515a65]">
                        <Check size={15} strokeWidth={1.8} aria-hidden="true" className={`shrink-0 ${tone.accent}`} />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ol>

          <p className="mt-4 text-xs leading-relaxed text-[#62666d]">
            Project timelines vary based on scope, content availability, integrations and feedback. Ongoing support is optional and quoted separately.
          </p>
        </div>
      </section>

      {/* After launch and getting started, without duplicating the footer CTA. */}
      <section className="border-t border-[#dce7eb] bg-[#f7fafc] py-7 sm:py-10">
        <div className={`${container} grid gap-5 lg:grid-cols-2`}>
          <article className="flex flex-col items-start gap-3 rounded-[20px] border border-[#b4d8cc] bg-gradient-to-br from-[#eef8f4] via-white to-white p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#b4d8cc] bg-white text-[#225d52]">
                <Headphones size={20} strokeWidth={1.7} aria-hidden="true" />
              </span>
              <h2 className="text-xl font-semibold tracking-tight">Support after launch.</h2>
            </div>
            <p className="text-sm leading-relaxed text-[#515a65]">
              As your business evolves, we can help keep your website updated, improve performance and add functionality when needed.
            </p>
            <Link href="/services#website-care" className={`group mt-auto inline-flex items-center gap-2 text-sm font-semibold text-[#225d52] hover:underline ${focus}`}>
              Explore Website Care <Arrow />
            </Link>
          </article>

          <article className="flex flex-col items-start gap-3 rounded-[20px] border border-[#c9dce9] bg-gradient-to-br from-[#eef7fb] via-white to-white p-5 sm:p-6">
            <h2 className="text-xl font-semibold tracking-tight">Ready to get started?</h2>
            <p className="text-sm leading-relaxed text-[#515a65]">
              Answer a few questions about your website needs for a free estimate, or contact us about a custom project.
            </p>
            <div className="mt-auto flex flex-wrap items-center gap-3">
              <Link href="/estimate" className={primary}>Get a Free Estimate <Arrow /></Link>
              <Link href="/contact" className={`group inline-flex items-center gap-2 text-sm font-semibold text-[#315772] hover:underline ${focus}`}>
                Contact Us <Arrow />
              </Link>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
