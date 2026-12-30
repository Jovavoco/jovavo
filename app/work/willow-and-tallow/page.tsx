import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Heart,
  MonitorSmartphone,
  Palette,
  ShoppingBag,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Willow & Tallow Case Study | Jovavo",
  description:
    "Explore Jovavo's e-commerce website design for Willow & Tallow, combining a cohesive brand identity with an approachable shopping experience.",
};

const websiteUrl = "https://willowandtallow.com/";
const websiteImage = "/images/work/willow-tallow.png";

const features = [
  {
    icon: Palette,
    title: "Brand-Led Design",
    description: "A cohesive visual experience that reflects Willow & Tallow's natural, refined identity.",
    tone: "border-[#c9dce9] bg-gradient-to-br from-[#e2f0fa] via-[#f3f9fc] to-white",
    iconTone: "border-[#c5dce9] bg-white/80 text-[#315772]",
  },
  {
    icon: ShoppingBag,
    title: "E-Commerce",
    description: "An intuitive shopping experience with products that are easy to discover and browse.",
    tone: "border-[#b4d8cc] bg-gradient-to-br from-[#cfece3] via-[#eff8f5] to-white",
    iconTone: "border-[#b4d8cc] bg-white/80 text-[#225d52]",
  },
  {
    icon: MonitorSmartphone,
    title: "Mobile Friendly",
    description: "Responsive layouts designed for phones, tablets and desktop screens.",
    tone: "border-[#d9cce9] bg-gradient-to-br from-[#ece2f6] via-[#f8f4fb] to-white",
    iconTone: "border-[#d9cce9] bg-white/80 text-[#65517b]",
  },
  {
    icon: Heart,
    title: "Customer Focused",
    description: "Clear navigation and thoughtful content that make the customer journey simple.",
    tone: "border-[#cbdde4] bg-gradient-to-br from-[#e5eef3] via-[#f4f8fa] to-white",
    iconTone: "border-[#cbdde4] bg-white/80 text-[#315772]",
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

export default function WillowAndTallowCaseStudy() {
  return (
    <main className="min-h-screen bg-white font-sans text-[#17191d] antialiased">
      {/* Project overview and existing storefront image. */}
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
          <Link href="/work" className={`group inline-flex items-center gap-2 text-sm font-medium text-[#315772] hover:underline ${focus}`}>
            <ArrowLeft size={16} strokeWidth={1.7} aria-hidden="true" className="transition-transform motion-safe:group-hover:-translate-x-0.5" />
            Back to Work
          </Link>

          <div className="mt-6 grid items-center gap-8 lg:grid-cols-[1fr_1fr] lg:gap-12 xl:gap-16">
            <div>
              <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[#315772]">
                Willow &amp; Tallow
                <span className="rounded-full border border-[#c9dce9] bg-[#e2f0fa] px-2.5 py-1 text-xs text-[#315772]">
                  In Development
                </span>
              </p>

              <h1 className="mt-4 text-[clamp(2.65rem,4.8vw,4.65rem)] font-semibold leading-[1.03] tracking-[-0.065em]">
                A thoughtful home
                <span className="block bg-gradient-to-r from-[#315772] via-[#225d52] to-[#65517b] bg-clip-text text-transparent">
                  for the brand.
                </span>
              </h1>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-[#515a65] sm:text-lg">
                A brand-led e-commerce experience for Willow &amp; Tallow that brings its visual identity, products and story together in one intuitive shopping experience.
              </p>
              <p className="mt-3 text-sm font-medium text-[#515a65]">
                E-commerce · Web design · Brand experience
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <a href={websiteUrl} target="_blank" rel="noopener noreferrer" className={primary}>
                  Visit Website <Arrow />
                </a>
                <a href="#features" className={secondary}>Explore Features</a>
              </div>
            </div>

            <figure className="overflow-hidden rounded-[24px] border border-white/90 bg-white/60 p-2.5 shadow-[0_16px_44px_rgba(49,87,114,0.09)] sm:p-3.5">
              <div className="overflow-hidden rounded-[16px] border border-[#dce7eb] bg-white">
                <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-[#e4eaf0] bg-[#f7fafc] px-3 py-2.5">
                  <span className="size-2 rounded-full bg-[#d4c2dc]" />
                  <span className="size-2 rounded-full bg-[#bdd8e7]" />
                  <span className="size-2 rounded-full bg-[#b4d8cc]" />
                  <span className="ml-2 text-xs font-medium text-[#62666d]">willowandtallow.com</span>
                </div>
                <img
                  src={websiteImage}
                  alt="Willow & Tallow e-commerce homepage designed by Jovavo"
                  className="block max-h-[460px] w-full bg-[#f4f5f3] object-contain object-center"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-3 px-1 pt-3 text-xs text-[#515a65]">
                <span>Brand-led storefront design</span>
                <a href={websiteImage} target="_blank" rel="noopener noreferrer" className={`font-semibold text-[#315772] underline underline-offset-2 ${focus}`}>
                  View full screenshot
                </a>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* The challenge and solution, presented side by side. */}
      <section aria-label="Project overview" className="py-9 sm:py-12">
        <div className={`${container} grid gap-4 md:grid-cols-2`}>
          <article className="rounded-[20px] border border-[#dce7eb] bg-white p-5 sm:p-6">
            <p className="text-sm font-semibold text-[#315772]">What they needed</p>
            <h2 className="mt-2 text-[1.6rem] font-semibold leading-tight tracking-[-0.045em] sm:text-[1.85rem]">
              A website that felt like the brand.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#515a65] sm:text-base">
              Willow &amp; Tallow needed an online presence to introduce the brand, showcase its products and make shopping feel consistent with its visual identity.
            </p>
          </article>

          <article className="rounded-[20px] border border-[#b4d8cc] bg-gradient-to-br from-[#edf8f3] via-white to-white p-5 sm:p-6">
            <p className="text-sm font-semibold text-[#225d52]">What we created</p>
            <h2 className="mt-2 text-[1.6rem] font-semibold leading-tight tracking-[-0.045em] sm:text-[1.85rem]">
              A cohesive shopping experience.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#515a65] sm:text-base">
              We designed an online storefront that connects brand storytelling, product discovery and shopping through clean layouts and straightforward navigation.
            </p>
          </article>
        </div>
      </section>

      {/* All four original features, with concise descriptions. */}
      <section id="features" aria-labelledby="features-heading" className="scroll-mt-28 border-y border-[#dce7eb] bg-[#f7fafc] py-9 sm:py-12">
        <div className={container}>
          <header className="mb-6">
            <h2 id="features-heading" className="text-[2rem] font-semibold leading-[1.08] tracking-[-0.05em] sm:text-[2.6rem]">
              Simple for customers. True to the brand.
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#515a65] sm:text-base">
              A calm storefront design that lets the brand and products take center stage.
            </p>
          </header>

          <div className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ title, icon: Icon, description, tone, iconTone }) => (
              <article key={title} className={`flex min-w-0 flex-col rounded-[20px] border p-5 sm:p-6 ${tone}`}>
                <span className={`flex size-11 items-center justify-center rounded-xl border ${iconTone}`}>
                  <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#515a65]">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* A compact next step, avoiding another large CTA before the footer. */}
      <section className="py-8 sm:py-10">
        <div className={`${container} flex flex-col justify-between gap-4 sm:flex-row sm:items-center`}>
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Your brand deserves a website of its own.</h2>
            <p className="mt-1 max-w-xl text-sm leading-relaxed text-[#515a65]">
              Tell us what you need, or answer a few questions to see your starting estimate.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/estimate" className={primary}>Get a Free Estimate <Arrow /></Link>
            <Link href="/contact" className={`group inline-flex items-center gap-2 text-sm font-semibold text-[#315772] hover:underline ${focus}`}>
              Contact Us <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
