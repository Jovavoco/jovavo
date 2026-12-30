import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronDown,
  BarChart3,
  Code2,
  Globe2,
  Headphones,
  LayoutTemplate,
  MonitorSmartphone,
  ShoppingBag,
} from "lucide-react";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Affordable Web Design & Digital Marketing",
  description:
    "Jovavo creates affordable custom websites, online stores, and manages Google and Meta advertising for small and growing businesses. Explore transparent starting prices and request a quote.",
};

const plans = [
  {
    name: "Starter",
    description: "For small businesses that need a professional online presence.",
    price: "$499",
    scope: "1–3 website pages",
    icon: Globe2,
    features: [
      "Standard contact form",
      "Basic booking links or embeds",
    ],
  },
  {
    name: "Business",
    description: "For businesses with more services, information or a portfolio.",
    price: "$999",
    scope: "4–7 website pages",
    icon: LayoutTemplate,
    features: [
      "Dedicated service or portfolio pages",
      "On-page SEO and analytics setup",
    ],
  },
  {
    name: "E-commerce",
    description: "For businesses that want to sell products directly online.",
    price: "$1,499",
    scope: "Up to 20 products + 1–3 standard pages",
    icon: ShoppingBag,
    features: [
      "Custom storefront and product catalog",
      "Shopping cart, checkout and payments",
    ],
  },
];


const palette = [
  { border: "border-[#c9dce9]", accent: "text-[#315772]", top: "bg-gradient-to-br from-[#e2f0fa] via-[#f2f8fc] to-white", icon: "border-[#c5dce9] bg-white/75 text-[#315772]", scope: "border-[#d0e2ed] bg-[#f1f8fb] text-[#315772]", button: "border-[#315772] bg-[#315772] text-white hover:bg-[#24445d]" },
  { border: "border-[#a8d0c4] ring-1 ring-[#a8d0c4]", accent: "text-[#225d52]", top: "bg-gradient-to-br from-[#cfece3] via-[#edf8f3] to-white", icon: "border-[#b4d8cc] bg-white/75 text-[#225d52]", scope: "border-[#beded3] bg-[#eef8f4] text-[#225d52]", button: "border-[#225d52] bg-[#225d52] text-white hover:bg-[#194b42]" },
  { border: "border-[#d9cfe8]", accent: "text-[#65517b]", top: "bg-gradient-to-br from-[#ece2f6] via-[#f7f3fb] to-white", icon: "border-[#d9cce9] bg-white/75 text-[#65517b]", scope: "border-[#e1d7ed] bg-[#f8f4fb] text-[#65517b]", button: "border-[#65517b] bg-[#65517b] text-white hover:bg-[#503d65]" },
];


const services = [
  {
    icon: MonitorSmartphone,
    title: "Website design",
    description: "A professional, mobile-friendly website built around your brand.",
    href: "/services#website-design",
    linkText: "Explore web design",
  },
  {
    icon: ShoppingBag,
    title: "E-commerce",
    description: "An online store designed to make browsing and buying simple.",
    href: "/services#web-development",
    linkText: "Explore online stores",
  },
  {
    icon: Code2,
    title: "Web development",
    description: "Custom features and integrations that fit the way you work.",
    href: "/services#web-development",
    linkText: "Explore development",
  },
  {
    icon: BarChart3,
    title: "Digital marketing",
    description: "Reach customers through search visibility, Google Ads and Meta Ads.",
    href: "/services#digital-growth",
    linkText: "Explore marketing",
  },
];

const advantages = [
  {
    icon: LayoutTemplate,
    title: "Designed for your business",
    description: "Tailored to your brand and goals, without the work of customizing a template yourself.",
  },
  {
    icon: Code2,
    title: "We handle the technical work",
    description: "We take care of design, development, setup and launch so you can focus on your business.",
  },
  {
    icon: Headphones,
    title: "Work directly with us",
    description: "Clear communication throughout the build, plus the option of ongoing support.",
  },
];

const faqs = [
  {
    question: "Are the listed prices monthly or one-time?",
    answer:
      "The listed starting prices are one-time design and development fees. Domain registration, hosting, paid integrations, advertising budgets, and ongoing maintenance may involve separate costs. We clarify these when preparing your quote.",
  },
  {
    question: "How long does it take to build a website?",
    answer:
      "Many standard website projects can move from kickoff to launch in around two weeks. The timeline depends on the project scope, content availability, feedback, and any additional functionality.",
  },
  {
    question: "Can you work on my existing website?",
    answer:
      "Yes. Tell us about your current website, what platform it uses, and what you would like to improve. We can help determine whether a redesign, targeted updates, or a new website makes the most sense.",
  },
  {
    question: "Is basic content writing included?",
    answer: "Yes. Basic writing and editing based on the information you provide about your business is included in every website package.",
  },
];

const container = "mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-16";
const sectionTitle =
  "text-[2.25rem] font-semibold leading-[1.08] tracking-[-0.045em] sm:text-[2.7rem] lg:text-[3.15rem]";
const primaryButton =
  "group inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full bg-[#191b20] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#3b4048] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#191b20]";
function Arrow() {
  return (
    <ArrowUpRight
      aria-hidden="true"
      size={17}
      strokeWidth={1.8}
      className="shrink-0 transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
    />
  );
}

function Check() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#cfece3] text-[12px] font-bold text-[#225d52]"
    >
      ✓
    </span>
  );
}

const heroBenefits = ["Custom design", "Mobile responsive", "Built for your business"];

function HomeHero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden border-b border-[#dce7eb] bg-[#f6fafc] pb-6 pt-28 sm:pb-7 sm:pt-32 lg:pt-36"
    >
      {/* Soft color wash, matching the pricing cards. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_0%_0%,#dff1fa_0%,transparent_60%),radial-gradient(ellipse_at_100%_5%,#eae0f7_0%,transparent_60%),radial-gradient(ellipse_at_58%_100%,#cfece3_0%,transparent_52%),linear-gradient(135deg,#f9fcfd,#f7f5fb)]"
      />

      <div className="mx-auto w-full max-w-[1560px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid items-center gap-8 pb-9 sm:pb-12 lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] lg:gap-2 lg:pb-12 xl:gap-5 xl:pb-14">
          {/* Hero copy */}
          <div className="relative z-10 mx-auto w-full max-w-[720px] text-center lg:mx-0 lg:text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#315772] sm:text-xs lg:text-[13px]">
              Web design · E-commerce · Digital marketing
            </p>

            <h1
              id="hero-heading"
              className="mt-5 text-[clamp(2.7rem,5.05vw,4.9rem)] font-semibold leading-[1.02] tracking-[-0.06em] text-[#17191d] sm:mt-7"
            >
              <span className="block">A better website.</span>
              <span className="block text-[#285566]">A better price.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-[530px] text-base leading-relaxed text-[#515a65] sm:mt-6 sm:text-lg xl:text-xl lg:mx-0">
              Custom websites built for your business, without the hassle of
              building it yourself.
            </p>

            {/* Transparent price — no oversized pricing card */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[#515a65] sm:mt-8 lg:justify-start">
              <span className="flex items-baseline gap-2 sm:gap-3">
                <span className="text-sm sm:text-base xl:text-lg">Starting at</span>
                <strong className="text-[2.9rem] font-semibold leading-none tracking-[-0.07em] text-[#17191d] sm:text-[3.5rem] xl:text-[4rem]">
                  {plans[0].price}
                </strong>
              </span>
              <span aria-hidden="true" className="hidden h-9 w-px bg-[#bfcbd1] sm:block" />
              <span className="text-sm font-medium sm:text-base">One-time build fee</span>
            </div>

            <div className="mx-auto mt-7 flex w-full max-w-[510px] flex-col justify-center gap-3 min-[480px]:flex-row lg:mx-0 lg:justify-start">
              <Link
                href="/estimate"
                className="group inline-flex min-h-[54px] items-center justify-center gap-3 whitespace-nowrap rounded-full bg-[#203c49] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#315772] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315772] xl:px-8 xl:text-[15px]"
              >
                Get a Free Estimate <Arrow />
              </Link>
              <Link
                href="/pricing"
                className="group inline-flex min-h-[54px] items-center justify-center gap-3 whitespace-nowrap rounded-full border border-[#9daeb9] bg-white/60 px-6 py-3.5 text-sm font-semibold text-[#17191d] transition-colors hover:border-[#315772] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315772] xl:px-8 xl:text-[15px]"
              >
                View pricing <Arrow />
              </Link>
            </div>

            <p className="mt-3.5 text-sm text-[#515a65]">
              Answer a few questions. No commitment.
            </p>
          </div>

          {/* Use the actual transparent browser + phone artwork. */}
          <div className="relative mx-auto w-full max-w-[670px] lg:-my-2 lg:max-w-none">
            <Image
              src="/images/hero-website.webp"
              alt="Responsive website design preview with desktop browser, mobile website and design tools"
              width={1536}
              height={1024}
              sizes="(min-width: 1024px) 52vw, (min-width: 640px) 670px, 100vw"
              loading="eager"
              fetchPriority="high"
              className="block h-auto w-full object-contain"
            />
          </div>
        </div>

        {/* Simple benefit strip, as in the reference. */}
        <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 border-t border-[#315772]/15 pt-5 text-center text-xs font-semibold text-[#34434c] sm:grid sm:grid-cols-3 sm:gap-0 sm:text-sm sm:[&>li+li]:border-l sm:[&>li+li]:border-[#315772]/20">
          {heroBenefits.map((benefit) => (
            <li key={benefit}>{benefit}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-white font-sans text-[#17191d] antialiased">
      <HomeHero />

      {/* 2. PRICING — a quick overview, with full details on /pricing */}
      <section id="pricing" className="scroll-mt-28 border-b border-[#e4eaf0] bg-white py-12 sm:py-16">
        <div className={container}>
          <Reveal>
            <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h2 className={sectionTitle}>Great websites. <span className="text-[#315772]">Fair prices.</span></h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#515a65] sm:text-base">
                  Find the right starting package for your business. One-time design and development fees.
                </p>
              </div>
              <Link href="/pricing" className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#315772] hover:underline">
                View full pricing <Arrow />
              </Link>
            </header>
          </Reveal>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {plans.map((plan, index) => {
              const Icon = plan.icon;
              const tone = palette[index];
              return (
                <article key={plan.name} className={`flex min-w-0 flex-col rounded-[22px] border p-5 sm:p-6 ${tone.border} ${tone.top}`}>
                  <div className="flex items-center gap-3">
                    <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl border ${tone.icon}`}>
                      <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-semibold tracking-tight">{plan.name}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#515a65] md:min-h-[64px] xl:min-h-[44px]">{plan.description}</p>
                  <p className="mt-4 text-xs text-[#596271]">Starting at</p>
                  <p className={`mt-1 text-[3rem] font-semibold leading-none tracking-[-0.07em] ${tone.accent}`}>{plan.price}</p>
                  <p className={`mt-4 flex min-h-[48px] items-center rounded-xl border px-3 py-2 text-sm font-semibold ${tone.scope}`}>{plan.scope}</p>
                  <ul className="mt-4 flex-1 space-y-2.5 pb-5">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm leading-relaxed text-[#49515b]">
                        <Check /> <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/estimate"
                    className={`group flex min-h-[46px] items-center justify-between gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17191d] ${tone.button}`}
                  >
                    Get a Free Estimate <Arrow />
                  </Link>
                </article>
              );
            })}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-[#62666d]">
            Hosting, domains, paid third-party services, applicable taxes and ongoing maintenance are separate. Final quotes depend on confirmed scope. <Link href="/pricing" className="font-semibold underline underline-offset-2">See everything included.</Link>
          </p>
        </div>
      </section>

      {/* 3. SERVICES — four concise offerings, no duplicate service gallery */}
      <section id="services" className="scroll-mt-28 bg-[#f8fbfc] py-12 sm:py-16">
        <div className={container}>
          <Reveal>
            <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h2 className={sectionTitle}>What we do.</h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#515a65] sm:text-base">
                  Everything your business needs to build and improve its online presence.
                </p>
              </div>
              <Link href="/services" className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#315772] hover:underline">
                Explore services <Arrow />
              </Link>
            </header>
          </Reveal>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => {
              const Icon = service.icon;
              const tone = palette[index % palette.length];
              return (
                <Link key={service.title} href={service.href} className="group flex h-full flex-col rounded-[18px] border border-[#dce7eb] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#a8c6d6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315772]">
                  <div className="flex items-center justify-between gap-3">
                    <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl border ${tone.scope}`}>
                      <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span className="text-[#315772]"><Arrow /></span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#515a65]">{service.description}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

{/* =========================================================
    4. WHY JOVAVO & PROCESS
========================================================= */}

<section
  id="why-jovavo"
  className="scroll-mt-28 border-y border-[#e1e9ed] bg-white py-14 sm:py-20"
>
  <div className={container}>
    <div className="relative isolate overflow-hidden rounded-[28px] border border-[#dce7eb] bg-[linear-gradient(120deg,#e2f0fa_0%,#f7fafc_45%,#e2f2eb_75%,#eee7f7_100%)] p-6 sm:p-10 lg:p-12">

      {/* Subtle technical grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-30 [background-image:linear-gradient(to_right,#31577215_1px,transparent_1px),linear-gradient(to_bottom,#31577215_1px,transparent_1px)] [background-size:44px_44px] [mask-image:linear-gradient(to_right,black,transparent)]"
      />

      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">

        {/* LEFT — WHY JOVAVO */}
        <Reveal>
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-[#315772]">
              <span className="size-2 rounded-full bg-[#315772]" />
              Why Jovavo
            </p>

            <h2 className="mt-5 text-[2.5rem] font-semibold leading-[1.04] tracking-[-0.055em] sm:text-[3.2rem] xl:text-[3.65rem]">
              You run your business.

              <span className="mt-1 block bg-gradient-to-r from-[#315772] to-[#225d52] bg-clip-text text-transparent">
                We build your website.
              </span>
            </h2>

            <p className="mt-6 max-w-[500px] text-[15px] leading-[1.8] text-[#515d68] sm:text-[16px]">
              You shouldn&apos;t have to spend hours learning website
              builders, managing templates, or figuring out the
              technical side of running a website.
            </p>

            <p className="mt-3 max-w-[500px] text-[15px] leading-[1.8] text-[#515d68] sm:text-[16px]">
              We take care of the design, development, and launch
              so you can focus on growing your business.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/estimate"
                className="group inline-flex min-h-[50px] items-center justify-center gap-3 rounded-full bg-[#294e63] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1d3c4f]"
              >
                Find My Website Package
                <Arrow />
              </Link>

              <Link
                href="/pricing"
                className="group inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[#315772]/20 bg-white/60 px-6 py-3 text-sm font-semibold text-[#315772] transition-colors hover:bg-white"
              >
                View Pricing
                <Arrow />
              </Link>
            </div>

            <p className="mt-4 text-xs text-[#515d68]">
              Free estimate. No commitment.
            </p>
          </div>
        </Reveal>

        {/* RIGHT — BENEFITS */}
        <div className="grid gap-3">
          {advantages.map((item, index) => {
            const Icon = item.icon;
            const tone = palette[index % palette.length];

            return (
              <Reveal key={item.title} delay={index * 70}>
                <div className="group flex items-start gap-4 rounded-[20px] border border-white/90 bg-white/75 p-5 shadow-[0_3px_15px_rgba(35,65,85,0.035)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white sm:p-6">

                  <span
                    className={`flex size-12 shrink-0 items-center justify-center rounded-[14px] border transition-transform duration-300 group-hover:scale-105 ${tone.scope}`}
                  >
                    <Icon
                      size={23}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </span>

                  <div>
                    <h3 className="text-[16px] font-semibold tracking-[-0.025em] text-[#17191d]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#515d68]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>

    {/* =====================================================
        SIMPLE PROCESS
    ===================================================== */}

    <div id="process" className="mt-12 scroll-mt-28 sm:mt-16">

      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h3 className="text-[1.8rem] font-semibold tracking-[-0.045em] sm:text-[2.2rem]">
              Getting started is simple.
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-[#515d68] sm:text-base">
              From your first estimate to your finished website.
            </p>
          </div>

          <Link
            href="/process"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#315772] hover:underline"
          >
            Explore Our Process
            <Arrow />
          </Link>
        </div>
      </Reveal>

      <ol className="mt-6 grid gap-4 md:grid-cols-3">
        {[
          {
            title: "Tell us what you need.",
            text: "Answer a few questions about your business and receive an estimated starting price.",
          },
          {
            title: "We design and build.",
            text: "Once we confirm your project, we create a website designed around your business.",
          },
          {
            title: "Get your business online.",
            text: "Review your website, make agreed revisions, and get ready for launch.",
          },
        ].map((step, index) => {
          const tone = palette[index];

          return (
            <li
              key={step.title}
              className={`relative overflow-hidden rounded-[20px] border p-6 ${tone.border} ${tone.top}`}
            >
              <span
                className={`inline-flex size-10 items-center justify-center rounded-xl border text-sm font-semibold ${tone.scope}`}
              >
                0{index + 1}
              </span>

              <h4 className="mt-5 text-[17px] font-semibold tracking-[-0.025em]">
                {step.title}
              </h4>

              <p className="mt-2 text-sm leading-relaxed text-[#515d68]">
                {step.text}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  </div>
</section>

{/* =========================================================
    CONSULTATION & CONTACT
========================================================= */}

<section
  id="consultation"
  className="scroll-mt-28 bg-white py-12 sm:py-16"
>
  <div className={container}>
    <Reveal>
      <div className="relative isolate overflow-hidden rounded-[28px] border border-[#d5e3e9] bg-[linear-gradient(115deg,#e2f0fa_0%,#f5f9fb_40%,#e1f1eb_70%,#ece2f6_100%)] px-6 py-9 sm:px-10 sm:py-12 lg:px-14">

        {/* Subtle background grid */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-30 [background-image:linear-gradient(to_right,#31577215_1px,transparent_1px),linear-gradient(to_bottom,#31577215_1px,transparent_1px)] [background-size:44px_44px] [mask-image:linear-gradient(to_left,black,transparent)]"
        />

        {/* =====================================================
            SECTION HEADING
        ===================================================== */}

        <div className="mx-auto max-w-[720px] text-center">

          <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#315772]">
            <span className="size-2 rounded-full bg-[#225d52]" />
            Let&apos;s Connect
          </p>

          <h2 className="mt-4 text-[2.4rem] font-semibold leading-[1.05] tracking-[-0.055em] sm:text-[3.2rem] lg:text-[3.6rem]">
            Your next website{" "}
            <span className="bg-gradient-to-r from-[#315772] via-[#225d52] to-[#65517b] bg-clip-text text-transparent">
              starts here.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-[580px] text-[15px] leading-relaxed text-[#515d68] sm:text-base">
            Whether you&apos;re ready to get started or just
            exploring your options, we make it easy to take
            the next step.
          </p>

        </div>

        {/* =====================================================
            THREE WAYS TO GET STARTED
        ===================================================== */}

        <div className="mt-9 grid gap-4 lg:grid-cols-3">

          {/* FREE ESTIMATE */}

          <div className="group flex h-full flex-col rounded-[22px] border border-[#c5dce9] bg-white/80 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white sm:p-7">

            <div className="flex size-12 items-center justify-center rounded-[14px] border border-[#c5dce9] bg-[#e2f0fa] text-[#315772]">
              <LayoutTemplate
                size={24}
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </div>

            <h3 className="mt-5 text-[21px] font-semibold tracking-[-0.035em]">
              Get a Free Estimate
            </h3>

            <p className="mt-3 flex-1 text-sm leading-relaxed text-[#515d68]">
              Answer a few quick questions about your business
              and see what kind of website fits your needs
              and budget.
            </p>

            <div className="mb-5 mt-5 border-t border-[#dce7eb] pt-4">

              <p className="text-sm font-semibold text-[#315772]">
                No commitment required
              </p>

            </div>

            <Link
              href="/estimate"
              className="group/button flex min-h-[48px] items-center justify-between gap-3 rounded-xl bg-[#315772] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#24445d]"
            >
              Get My Estimate

              <ArrowUpRight
                size={17}
                strokeWidth={1.7}
                className="transition-transform duration-300 group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5"
              />

            </Link>
          </div>

          {/* SCHEDULE CONSULTATION */}

          <div className="group flex h-full flex-col rounded-[22px] border border-[#b4d8cc] bg-white/80 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white sm:p-7">

            <div className="flex size-12 items-center justify-center rounded-[14px] border border-[#b4d8cc] bg-[#cfece3] text-[#225d52]">
              <Headphones
                size={24}
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </div>

            <h3 className="mt-5 text-[21px] font-semibold tracking-[-0.035em]">
              Schedule a Consultation
            </h3>

            <p className="mt-3 flex-1 text-sm leading-relaxed text-[#515d68]">
              Let&apos;s talk through your business, website goals,
              design ideas, and available options before
              getting started.
            </p>

            <div className="mb-5 mt-5 border-t border-[#dce7eb] pt-4">

              <p className="text-sm font-semibold text-[#225d52]">
                Personalized project guidance
              </p>

            </div>

            <Link
              href="/consultation"
              className="group/button flex min-h-[48px] items-center justify-between gap-3 rounded-xl bg-[#225d52] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#194b42]"
            >
              Schedule a Consultation

              <ArrowUpRight
                size={17}
                strokeWidth={1.7}
                className="transition-transform duration-300 group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5"
              />

            </Link>
          </div>

          {/* CONTACT US */}

          <div className="group flex h-full flex-col rounded-[22px] border border-[#d9cce9] bg-white/80 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white sm:p-7">

            <div className="flex size-12 items-center justify-center rounded-[14px] border border-[#d9cce9] bg-[#ece2f6] text-[#65517b]">
              <Mail
                size={24}
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </div>

            <h3 className="mt-5 text-[21px] font-semibold tracking-[-0.035em]">
              Contact Us
            </h3>

            <p className="mt-3 flex-1 text-sm leading-relaxed text-[#515d68]">
              Have a question or something specific in mind?
              Send us a message and tell us a little about
              what you&apos;re looking for.
            </p>

            <div className="mb-5 mt-5 border-t border-[#dce7eb] pt-4">

              <p className="text-sm font-semibold text-[#65517b]">
                No appointment needed
              </p>

            </div>

            <Link
              href="/contact"
              className="group/button flex min-h-[48px] items-center justify-between gap-3 rounded-xl bg-[#65517b] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#503d65]"
            >
              Send Us a Message

              <ArrowUpRight
                size={17}
                strokeWidth={1.7}
                className="transition-transform duration-300 group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5"
              />

            </Link>
          </div>
        </div>

        {/* DIRECT EMAIL */}

        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-sm text-[#515d68]">

          <span>Prefer email?</span>

          <a
            href="mailto:contact@jovavo.com"
            className="font-semibold text-[#315772] underline-offset-4 transition-colors hover:text-[#225d52] hover:underline"
          >
            contact@jovavo.com
          </a>

        </div>
      </div>
    </Reveal>
  </div>
</section>

      {/* 5. FAQ + ESTIMATE CTA — footer handles the final brand/contact area */}
      <section id="faq" className="scroll-mt-28 border-t border-[#dce7eb] bg-gradient-to-br from-[#f1f7fb] via-white to-[#f4f0fa] py-12 sm:py-16">
        <div className={container}>
          <div className="grid gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
            <Reveal>
              <div>
                <h2 className={sectionTitle}>Have questions?</h2>
                <p className="mt-3 max-w-sm text-base leading-relaxed text-[#515a65]">
                  Find out what you need and what it could cost before getting started.
                </p>
                <Link href="/estimate" className={`${primaryButton} mt-5`}>Get a Free Estimate <Arrow /></Link>
                <Link href="/contact" className="mt-4 block w-fit text-sm font-semibold text-[#315772] underline underline-offset-4">Contact us</Link>
              </div>
            </Reveal>
            <div>
              <div className="divide-y divide-[#e3e9ed] rounded-[20px] border border-[#dce7eb] bg-white px-5 sm:px-6">
                {faqs.map((faq) => (
                  <details key={faq.question} className="group py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#315772] [&::-webkit-details-marker]:hidden">
                      {faq.question}
                      <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#e2f0fa] text-[#315772] transition-transform group-open:rotate-180"><ChevronDown size={16} /></span>
                    </summary>
                    <p className="mt-3 pr-5 text-sm leading-relaxed text-[#515a65]">{faq.answer}</p>
                  </details>
                ))}
              </div>
              <Link href="/faq" className="group mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#315772] hover:underline">View all frequently asked questions <Arrow /></Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
