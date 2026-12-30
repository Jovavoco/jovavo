import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Globe2,
  LayoutTemplate,
  ShoppingBag,
  Plus,
  CircleHelp,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Website Design Pricing | Jovavo",
  description: "Custom, professional websites from $499. Explore transparent website design, business and e-commerce pricing, or get a free personalized estimate.",
};

const packages = [
  {
    name: "Starter",
    description: "For small businesses that need a professional online presence.",
    price: "$499",
    scope: "1–3 website pages",
    icon: Globe2,
    featured: false,
    features: [
      "Standard contact form",
      "Basic appointment booking links or embeds",
      "1 consolidated revision round",
    ],
  },
  {
    name: "Business",
    description: "For businesses with more services, information or a portfolio.",
    price: "$999",
    scope: "4–7 website pages",
    icon: LayoutTemplate,
    featured: true,
    features: [
      "Dedicated service or portfolio pages",
      "Standard lead generation forms",
      "On-page SEO and analytics setup",
      "Basic appointment booking links or embeds",
      "2 consolidated revision rounds",
    ],
  },
  {
    name: "E-commerce",
    description: "For businesses that want to sell products directly online.",
    price: "$1,499",
    scope: "Up to 20 products + 1–3 standard pages",
    icon: ShoppingBag,
    featured: false,
    features: [
      "Custom storefront and product catalog",
      "Shopping cart and checkout",
      "Payment integration",
      "Basic shipping configuration",
      "2 consolidated revision rounds",
    ],
  },
];

const included = [
  { name: "Custom design", detail: "A website tailored to your business and brand." },
  { name: "Responsive layouts", detail: "Designed for desktop, tablet and mobile." },
  { name: "Basic content assistance", detail: "Writing and editing based on your business information." },
  { name: "Basic SEO", detail: "Essential page titles, descriptions and structure." },
  { name: "Social links and maps", detail: "Standard links and map embeds where needed." },
  { name: "Development and launch", detail: "Your website built and prepared to go live." },
];

const addOns = [
  { name: "Advanced inquiry forms", detail: "Detailed applications or custom forms.", price: "From $125" },
  { name: "Additional product setup", detail: "21–50 products / 51–100 products.", price: "From $250 / $500" },
  { name: "Extra store pages", detail: "4–7 / 8–12 standard pages.", price: "+$250 / +$500" },
  { name: "Extended business website", detail: "8 or more standard website pages.", price: "From $1,499 total" },
  { name: "Custom functionality", detail: "Custom booking systems, dashboards, accounts or complex integrations.", price: "Custom quote" },
  { name: "Ongoing support", detail: "Updates and maintenance after launch.", price: "Custom quote" },
];

const faqs = [
  { question: "Is this a one-time payment?", answer: "The website design and development prices shown are one-time starting build fees. Hosting, domain registration, paid third-party services and ongoing maintenance are separate. Your final quote will explain the confirmed scope and applicable costs." },
  { question: "Do I need to know which website package I want?", answer: "Not at all. Answer a few simple questions in our free estimate quiz and we’ll recommend a starting package based on your business goals." },
  { question: "Can you redesign a website I already have?", answer: "Yes. We can review your current website and recommend a redesign that fits your needs. The final cost depends on its existing platform, content and any functionality that needs to be preserved." },
  { question: "Does appointment scheduling cost extra?", answer: "Basic links or embeds from a supported scheduling service are included in standard website packages when needed. Paid scheduling subscriptions and custom-built booking systems are separate." },
  { question: "What if I need more pages or products?", answer: "We can accommodate a larger website or product catalog with an adjusted estimate. The website quiz takes page scope and catalog size into account." },
  { question: "What happens after I get my estimate?", answer: "You can review your recommendation and request a final quote. We’ll confirm the project requirements, final pricing and timing before you commit." },
];

const palette = [
  { border: "border-[#c9dce9]", accent: "text-[#315772]", top: "bg-gradient-to-br from-[#e2f0fa] via-[#f2f8fc] to-white", icon: "border-[#c5dce9] bg-white/75 text-[#315772]", scope: "border-[#d0e2ed] bg-[#f1f8fb] text-[#315772]", button: "border-[#315772] bg-[#315772] text-white hover:bg-[#24445d]" },
  { border: "border-[#a8d0c4] ring-1 ring-[#a8d0c4]", accent: "text-[#225d52]", top: "bg-gradient-to-br from-[#cfece3] via-[#edf8f3] to-white", icon: "border-[#b4d8cc] bg-white/75 text-[#225d52]", scope: "border-[#beded3] bg-[#eef8f4] text-[#225d52]", button: "border-[#225d52] bg-[#225d52] text-white hover:bg-[#194b42]" },
  { border: "border-[#d9cfe8]", accent: "text-[#65517b]", top: "bg-gradient-to-br from-[#ece2f6] via-[#f7f3fb] to-white", icon: "border-[#d9cce9] bg-white/75 text-[#65517b]", scope: "border-[#e1d7ed] bg-[#f8f4fb] text-[#65517b]", button: "border-[#65517b] bg-[#65517b] text-white hover:bg-[#503d65]" },
];

const secondary = "group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border border-[#dddfe0] bg-white px-6 py-3 text-sm font-semibold text-[#17191d] transition hover:border-[#17191d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17191d]";

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-white font-sans text-[#17191d]">
      {/* The price cards are visible immediately below a compact editorial hero. */}
      <section className="relative isolate overflow-hidden px-5 pb-16 pt-28 sm:px-8 lg:px-12 lg:pb-24 lg:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[500px] [background:radial-gradient(ellipse_at_10%_0%,#e1effa_0%,transparent_51%),radial-gradient(ellipse_at_92%_10%,#e9e0f6_0%,transparent_48%),linear-gradient(180deg,#f4fbf9,white_90%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[430px] opacity-70 [background-image:linear-gradient(to_right,#17191d08_1px,transparent_1px),linear-gradient(to_bottom,#17191d08_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="mx-auto max-w-[1240px]">
          <header className="grid items-end gap-6 pb-8 sm:pb-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
            <div>
              <h1 className="max-w-[770px] text-[2.8rem] font-semibold leading-[0.99] tracking-[-0.07em] sm:text-[4.4rem] xl:text-[5.1rem]">
                Great websites.
                <span className="block bg-gradient-to-r from-[#315772] via-[#225d52] to-[#65517b] bg-clip-text text-transparent">Fair prices.</span>
              </h1>
            </div>
            <div className="lg:pb-1">
              <p className="max-w-[440px] text-base leading-relaxed text-[#53585b] sm:text-lg">
                A professional website shouldn’t be out of reach. Choose a package that fits your business, or get a personalized estimate in five quick questions.
              </p>
              <Link href="/estimate" className="group mt-4 inline-flex items-center gap-2 border-b border-[#17191d]/20 pb-1 text-sm font-semibold hover:border-[#17191d]">
                Find my website package <ArrowUpRight size={16} strokeWidth={1.7} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </header>

          <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-[#17191d]/10 py-3.5 text-xs font-medium text-[#53585b] sm:text-[13px]">
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 size={15} strokeWidth={1.6} /> One-time build fees</span>
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 size={15} strokeWidth={1.6} /> Basic integrations included</span>
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 size={15} strokeWidth={1.6} /> Free, no-commitment estimates</span>
          </div>

          {/* Light cards, distinct restrained accent colours, and aligned pricing. */}
          <div className="grid items-stretch gap-4 lg:grid-cols-3 lg:gap-4">
            {packages.map((plan, index) => {
              const Icon = plan.icon;
              const tone = palette[index];
              return (
                <article key={plan.name} className={`group relative flex min-w-0 flex-col overflow-hidden rounded-[22px] border bg-white shadow-[0_10px_36px_rgba(45,65,85,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_17px_42px_rgba(45,65,85,0.10)] ${tone.border}`}>
                  <div className={`relative px-6 pb-6 pt-6 sm:px-7 sm:pt-7 ${tone.top}`}>
                    <div className="flex items-center gap-3.5">
                      <span className={`flex size-12 shrink-0 items-center justify-center rounded-xl border ${tone.icon}`}>
                        <Icon size={23} strokeWidth={1.7} aria-hidden="true" />
                      </span>
                      <h2 className="text-xl font-semibold tracking-[-0.035em] sm:text-2xl">{plan.name}</h2>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[#515a65] lg:min-h-[44px]">{plan.description}</p>
                    <div className="mt-6">
                      <p className="text-xs font-medium text-[#596271]">Starting at</p>
                      <p className={`mt-1 text-[3.25rem] font-semibold leading-none tracking-[-0.07em] sm:text-[3.65rem] ${tone.accent}`}>{plan.price}</p>
                      <p className="mt-2 text-xs text-[#596271]">One-time build fee</p>
                    </div>
                    <p className={`mt-5 flex min-h-[48px] items-center rounded-xl border px-3 py-2.5 text-sm font-semibold ${tone.scope}`}>{plan.scope}</p>
                    <Link href="/estimate" className={`group mt-4 inline-flex min-h-[49px] w-full items-center justify-between gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17191d] ${tone.button}`}>
                      Get a Free Estimate
                      <ArrowUpRight size={16} strokeWidth={1.7} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                  <div className="flex-1 border-t border-[#e8eced] bg-white px-6 pb-7 pt-5 sm:px-7">
                    <p className="mb-4 text-xs font-semibold text-[#62666d]">{plan.featured ? "Business package features" : "Package features"}</p>
                    <ul className="space-y-3">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[#49515b] sm:text-sm">
                          <Check size={16} strokeWidth={1.9} className={`mt-0.5 shrink-0 ${tone.accent}`} aria-hidden="true" /> {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="mt-4 flex flex-col items-start justify-between gap-3 rounded-xl border border-[#dce8e9] bg-gradient-to-r from-[#f0f7fb] via-white to-[#f1f8f5] px-5 py-4 text-sm sm:flex-row sm:items-center">
            <p className="text-[#53585b]"><span className="font-semibold text-[#17191d]">Need more than 7 pages?</span> Extended business websites start at $1,499.</p>
            <Link href="/estimate" className="inline-flex shrink-0 items-center gap-2 font-semibold hover:underline">Get an estimate <ArrowUpRight size={15} /></Link>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-[#62666d]">Starting prices are one-time build fees. Hosting, domains, paid third-party subscriptions, applicable taxes and ongoing maintenance are separate. Final quotes depend on confirmed scope.</p>
        </div>
      </section>

      {/* Shared inclusions: no repetitive feature lists across packages. */}
      <section className="border-y border-[#e4eaf0] bg-gradient-to-br from-[#f1f7fb] via-white to-[#f4f0fa] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-[1240px]">
          <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <h2 className="text-[2rem] font-semibold leading-[1.06] tracking-[-0.05em] sm:text-[3rem]">Included in <span className="text-[#315772]">every website.</span></h2>
            <p className="max-w-[400px] text-sm leading-relaxed text-[#62666d] sm:text-base">The essentials come standard, including basic content writing and editing.</p>
          </div>
          <div className="grid gap-px overflow-hidden rounded-[20px] border border-[#e1e3e0] bg-[#e1e3e0] sm:grid-cols-2 lg:grid-cols-3">
            {included.map((item, index) => (
              <article key={item.name} className="flex items-start gap-3.5 bg-white p-6 sm:p-7">
                <span className={`flex size-9 shrink-0 items-center justify-center rounded-xl border ${palette[index % palette.length].scope}`}><Check size={17} strokeWidth={1.8} aria-hidden="true" /></span>
                <div>
                  <h3 className="font-semibold tracking-tight">{item.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#62666d]">{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Clear list of optional work rather than a partially empty card grid. */}
      <section className="px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto grid max-w-[1240px] items-start gap-7 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <h2 className="text-[2rem] font-semibold leading-[1.06] tracking-[-0.05em] sm:text-[3rem]">Additional services.</h2>
            <p className="mt-4 max-w-[380px] text-sm leading-relaxed text-[#62666d] sm:text-base">Only pay extra for work beyond your package. We’ll confirm any optional costs with you before work begins.</p>
            <Link href="/estimate" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold hover:underline">Calculate my estimate <ArrowUpRight size={15} /></Link>
          </div>
          <div>
            <div className="overflow-hidden rounded-[20px] border border-[#e1e3e0]">
              <div className="flex items-center justify-between gap-4 border-b border-[#e1e3e0] bg-[#eef5fa] px-5 py-3 text-xs font-semibold text-[#315772] sm:px-6"><span>Service</span><span>Starting price</span></div>
              <dl className="divide-y divide-[#e9eae8] bg-white">
                {addOns.map((item) => (
                  <div key={item.name} className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-start sm:justify-between sm:gap-5 sm:px-6">
                    <div>
                      <dt className="text-sm font-semibold">{item.name}</dt>
                      <dd className="mt-1 text-xs leading-relaxed text-[#62666d] sm:text-sm">{item.detail}</dd>
                    </div>
                    <dd className="shrink-0 text-sm font-semibold tabular-nums">{item.price}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#62666d]">Large catalogs, extensive content creation and complex requirements may need a custom quote. Basic content assistance remains included.</p>
          </div>
        </div>
      </section>

      {/* Quiz CTA */}
      <section className="px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="relative isolate mx-auto grid max-w-[1240px] items-center gap-8 overflow-hidden rounded-[24px] border border-[#d0e3e5] bg-gradient-to-br from-[#e1eff8] via-[#f5f9f8] to-[#e9e1f4] p-7 text-[#17191d] sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:p-14">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-50 [background-image:linear-gradient(to_right,#31577213_1px,transparent_1px),linear-gradient(to_bottom,#31577213_1px,transparent_1px)] [background-size:42px_42px] [mask-image:linear-gradient(to_right,transparent,black)]" />
          <div>
            <h2 className="max-w-[600px] text-[2.1rem] font-semibold leading-[1.06] tracking-[-0.045em] sm:text-[3.2rem]">Let’s find the right website for you.</h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#515a65] sm:text-base">Answer five simple questions and get a personalized recommendation and price estimate without committing to a project.</p>
            <Link href="/estimate" className="group mt-6 inline-flex min-h-[48px] items-center justify-center gap-3 rounded-full bg-[#17191d] px-6 py-3 text-sm font-semibold text-white hover:bg-[#363d47]">Start my free estimate <ArrowUpRight size={16} strokeWidth={1.7} /></Link>
          </div>
          <div className="grid gap-px overflow-hidden rounded-[16px] border border-white bg-[#dce5e9] shadow-sm">
            {["Answer a few simple questions", "Find the right website package", "See your personalized starting price"].map((item, index) => (
              <div key={item} className="flex items-center gap-3 bg-white/90 px-4 py-4 sm:px-5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-[#d6e5ec] bg-[#eef5fa] text-xs font-semibold text-[#315772]">{index + 1}</span>
                <p className="flex-1 text-sm font-medium">{item}</p>
                {index < 2 ? <ChevronRight size={15} className="text-[#6a8292]" /> : <CheckCircle2 size={17} className="text-[#225d52]" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 pb-20 sm:px-8 lg:px-12 lg:pb-24">
        <div className="mx-auto grid max-w-[1240px] items-start gap-8 border-t border-[#e4e5e3] pt-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <h2 className="text-[2.1rem] font-semibold leading-[1.08] tracking-[-0.05em] sm:text-[3rem]">Frequently asked questions.</h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#62666d] sm:text-base">Still have questions about your project?</p>
            <Link href="/contact" className={secondary + " mt-6"}><CircleHelp size={16} /> Contact us</Link>
          </div>
          <div className="divide-y divide-[#e1e3e2] border-y border-[#e1e3e2]">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-[15px] font-semibold [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <Plus size={20} strokeWidth={1.5} className="shrink-0 text-[#62666d] transition-transform group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="mt-3 max-w-2xl pr-6 text-sm leading-relaxed text-[#62666d]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
