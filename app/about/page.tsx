import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Code2,
  HeartHandshake,
  Megaphone,
  MonitorSmartphone,
  Target,
  Zap,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Jovavo | Custom Websites & Digital Growth",
  description:
    "Jovavo is a digital studio offering affordable custom websites, e-commerce, development and digital marketing. Learn how we work and what makes us different.",
};

const values = [
  {
    title: "Purposeful design",
    icon: Target,
    description: "We design around your business and its customers, making your website clear, easy to navigate and professional on every screen.",
    tone: "border-[#c9dce9] bg-gradient-to-br from-[#e2f0fa] via-[#f4f9fc] to-white",
    iconTone: "border-[#c5dce9] bg-white/80 text-[#315772]",
  },
  {
    title: "Custom development",
    icon: Code2,
    description: "We handle the technical work, from a standard business website to e-commerce, custom features and more advanced systems.",
    tone: "border-[#b4d8cc] bg-gradient-to-br from-[#cfece3] via-[#eff8f5] to-white",
    iconTone: "border-[#b4d8cc] bg-white/80 text-[#225d52]",
  },
  {
    title: "Built to grow",
    icon: Zap,
    description: "As your business changes, your site can evolve through new features, integrations, advertising and ongoing support.",
    tone: "border-[#d9cfe8] bg-gradient-to-br from-[#ece2f6] via-[#f8f4fb] to-white",
    iconTone: "border-[#d9cce9] bg-white/80 text-[#65517b]",
  },
];

const capabilities = [
  {
    title: "Websites & e-commerce",
    icon: MonitorSmartphone,
    description: "Custom websites and online stores.",
    href: "/services#website-design",
    color: "border-[#c5dce9] bg-[#e2f0fa] text-[#315772]",
  },
  {
    title: "Custom development",
    icon: Code2,
    description: "Admin dashboards, customer portals and business automation.",
    href: "/services#web-development",
    color: "border-[#b4d8cc] bg-[#cfece3] text-[#225d52]",
  },
  {
    title: "Digital growth",
    icon: Megaphone,
    description: "Google Ads, Meta Ads and SEO.",
    href: "/services#digital-growth",
    color: "border-[#d9cce9] bg-[#ece2f6] text-[#65517b]",
  },
  {
    title: "Website care",
    icon: HeartHandshake,
    description: "Ongoing support, maintenance and improvements.",
    href: "/services#website-care",
    color: "border-[#cbdde4] bg-[#e5eef3] text-[#315772]",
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

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white font-sans text-[#17191d] antialiased">
      {/* About hero */}
      <section className="relative isolate overflow-hidden border-b border-[#dce7eb] bg-[#f8fcfd] pb-10 pt-28 sm:pb-14 sm:pt-32">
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
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_0.95fr] lg:gap-12 xl:gap-16">
            <div>
              <p className="mb-3 text-sm font-semibold text-[#315772]">About Jovavo</p>
              <h1 className="max-w-[690px] text-[clamp(2.65rem,4.8vw,4.65rem)] font-semibold leading-[1.03] tracking-[-0.065em]">
                Great websites.
                <span className="block bg-gradient-to-r from-[#315772] via-[#225d52] to-[#65517b] bg-clip-text text-transparent">Within reach.</span>
              </h1>
              <p className="mt-5 max-w-[560px] text-base leading-relaxed text-[#515a65] sm:text-lg">
                Jovavo is a digital studio that makes professional websites more accessible to small and growing businesses. We combine design and development with the tools that help your business operate and grow online.
              </p>
              <p className="mt-3 max-w-[530px] text-sm leading-relaxed text-[#515a65] sm:text-base">
                No need to figure out website builders on your own or commit to a premium agency budget. We build around what your business actually needs.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#515a65]">
                <span>Custom websites from</span>
                <strong className="text-[2rem] font-semibold leading-none tracking-[-0.06em] text-[#17191d]">$499</strong>
                <span className="text-xs">One-time build fee</span>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <Link href="/estimate" className={primary}>Get a Free Estimate <Arrow /></Link>
                <Link href="/work" className={secondary}>View Our Work <Arrow /></Link>
              </div>
              <Link href="/pricing" className={`mt-4 inline-block text-sm font-semibold text-[#315772] underline underline-offset-4 ${focus}`}>
                Explore our transparent pricing
              </Link>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] border border-[#c9dce9] bg-[#e2f0fa] shadow-[0_12px_36px_rgba(49,87,114,0.08)] sm:rounded-[28px]">
              <Image
                src="/images/about/jovavo-about-workspace.webp"
                alt="Illustrative digital design workspace with a website layout on a monitor and soft mint, blue and lavender glass panels"
                fill
                sizes="(min-width: 1024px) 46vw, (min-width: 640px) 90vw, 100vw"
                className="object-cover object-center"
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy and values in one section, rather than two similar ones. */}
      <section aria-labelledby="values-heading" className="py-10 sm:py-14">
        <div className={container}>
          <header className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <h2 id="values-heading" className="max-w-xl text-[2rem] font-semibold leading-[1.08] tracking-[-0.05em] sm:text-[2.6rem]">
              More than a good-looking website.
            </h2>
            <p className="max-w-lg text-sm leading-relaxed text-[#515a65] sm:text-base">
              Your website should help customers understand what you do, find what they need and take the next step. That is what guides our work.
            </p>
          </header>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {values.map(({ title, icon: Icon, description, tone, iconTone }) => (
              <article key={title} className={`flex min-w-0 flex-col rounded-[20px] border p-5 sm:p-6 ${tone}`}>
                <span className={`flex size-11 items-center justify-center rounded-xl border ${iconTone}`}>
                  <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-xl font-semibold tracking-[-0.03em]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#515a65]">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* A compact service overview; full details remain on /services. */}
      <section aria-labelledby="capabilities-heading" className="border-y border-[#dce7eb] bg-[#f7fafc] py-9 sm:py-12">
        <div className={container}>
          <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 id="capabilities-heading" className="text-[2rem] font-semibold leading-[1.08] tracking-[-0.05em] sm:text-[2.6rem]">
                Everything your website needs.
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#515a65] sm:text-base">
                From a simple business website to a complete digital platform.
              </p>
            </div>
            <Link href="/services" className={`group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#315772] hover:underline ${focus}`}>
              Explore All Services <Arrow />
            </Link>
          </header>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map(({ title, icon: Icon, description, href, color }) => (
              <Link key={title} href={href} className={`group flex min-w-0 flex-col rounded-[18px] border border-[#dce7eb] bg-white p-5 transition-colors hover:border-[#315772] ${focus}`}>
                <div className="flex items-center justify-between gap-3">
                  <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl border ${color}`}>
                    <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="text-[#315772]"><Arrow /></span>
                </div>
                <h3 className="mt-4 font-semibold tracking-tight">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#515a65]">{description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* No duplicate process diagram or large CTA: the dedicated pages and shared footer handle those. */}
      <section className="py-8 sm:py-10">
        <div className={`${container} flex flex-col justify-between gap-4 sm:flex-row sm:items-center`}>
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Clear communication from start to launch.</h2>
            <p className="mt-1 max-w-lg text-sm leading-relaxed text-[#515a65]">
              We confirm the scope, guide you through the design and build, then prepare your site for launch. Ongoing support is available separately.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/process" className={secondary}>See Our Process <Arrow /></Link>
            <Link href="/contact" className={`group inline-flex items-center gap-2 text-sm font-semibold text-[#315772] hover:underline ${focus}`}>
              Contact Us <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
