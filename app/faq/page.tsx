import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronDown,
  CircleHelp,
  DollarSign,
  MonitorSmartphone,
  TrendingUp,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Jovavo",
  description:
    "Find answers about Jovavo website pricing, design, e-commerce, timelines, digital marketing and ongoing support.",
};

const categories = [
  {
    id: "pricing-and-estimates",
    title: "Pricing & estimates",
    icon: DollarSign,
    description: "What your website costs and what's included.",
    border: "border-[#c9dce9]",
    background: "bg-gradient-to-br from-[#e2f0fa] via-[#f3f9fc] to-white",
    accent: "text-[#315772]",
    iconTone: "border-[#c5dce9] bg-white/80 text-[#315772]",
    questions: [
      {
        question: "How much does a website cost?",
        answer: "Starter websites begin at $499 for 1–3 pages, business websites start at $999 for 4–7 pages, and e-commerce websites start at $1,499 for up to 20 products and 1–3 standard pages. Final pricing depends on your scope.",
        link: { href: "/pricing", label: "View full pricing" },
      },
      {
        question: "Is the website price a one-time fee?",
        answer: "Yes. The listed prices are one-time design and development fees. Hosting, domain registration, paid third-party services, applicable taxes and optional ongoing maintenance are separate.",
      },
      {
        question: "How do I get a website estimate?",
        answer: "Answer a few questions about your business, website type and needed features. You'll receive a preliminary estimate and can request a final quote before committing.",
        link: { href: "/estimate", label: "Get a Free Estimate" },
      },
      {
        question: "Is content writing included?",
        answer: "Yes. Basic website content writing and editing based on the business information you provide is included. More extensive content projects can be discussed when confirming the scope.",
      },
      {
        question: "Is appointment scheduling included?",
        answer: "Basic appointment booking links or supported scheduling embeds are included when needed. Paid scheduling subscriptions and custom-built booking systems are quoted separately.",
      },
    ],
  },
  {
    id: "websites-and-development",
    title: "Websites & development",
    icon: MonitorSmartphone,
    description: "What we build and how projects work.",
    border: "border-[#b4d8cc]",
    background: "bg-gradient-to-br from-[#cfece3] via-[#eff8f5] to-white",
    accent: "text-[#225d52]",
    iconTone: "border-[#b4d8cc] bg-white/80 text-[#225d52]",
    questions: [
      {
        question: "What does Jovavo do?",
        answer: "Jovavo designs and develops professional websites, online stores and custom business systems. We also offer digital marketing and ongoing website support.",
        link: { href: "/services", label: "Explore our services" },
      },
      {
        question: "Do you only build websites?",
        answer: "No. We also develop customer portals, admin dashboards, business automation, booking systems and other custom features, depending on your requirements.",
      },
      {
        question: "Why hire Jovavo instead of using a website builder?",
        answer: "Website builders are a good option if you want to design and manage everything yourself. Jovavo handles the design, development, setup and launch for businesses that prefer a done-for-you service.",
      },
      {
        question: "How long does a website take?",
        answer: "Many small business websites take approximately 1–2 weeks, depending on scope, content availability, feedback and approvals. Larger stores and custom functionality may require more time.",
        link: { href: "/process", label: "See our process" },
      },
      {
        question: "Do you build e-commerce websites?",
        answer: "Yes. We build custom online stores with product pages, shopping carts, checkout and payment integration. Customer accounts, advanced admin tools and automated workflows can be scoped as needed.",
      },
      {
        question: "Can you redesign my existing website?",
        answer: "Yes. We can review your current site and recommend improvements to its appearance, content, mobile experience, navigation and functionality.",
        link: { href: "/estimate", label: "Estimate your redesign" },
      },
    ],
  },
  {
    id: "growth-and-support",
    title: "Marketing & support",
    icon: TrendingUp,
    description: "Digital growth and help after launch.",
    border: "border-[#d9cce9]",
    background: "bg-gradient-to-br from-[#ece2f6] via-[#f8f4fb] to-white",
    accent: "text-[#65517b]",
    iconTone: "border-[#d9cce9] bg-white/80 text-[#65517b]",
    questions: [
      {
        question: "Do you offer Google Ads management?",
        answer: "Yes. We can help set up and manage Google Ads campaigns for search visibility, lead generation and relevant business goals. Management fees and advertising budgets are separate from website build fees.",
      },
      {
        question: "Do you offer Meta advertising?",
        answer: "Yes. We can help with Facebook and Instagram advertising, including awareness, lead generation, retargeting and creative testing.",
      },
      {
        question: "Will my website show up on Google?",
        answer: "Our websites include basic SEO foundations such as page titles, descriptions and clear page structure. Search indexing and rankings also depend on content, competition and ongoing SEO efforts; specific rankings cannot be guaranteed.",
        link: { href: "/services#digital-growth", label: "Explore digital growth" },
      },
      {
        question: "Do you provide ongoing website support?",
        answer: "Yes. Optional ongoing support can include updates, maintenance, performance improvements, analytics review, new features and digital marketing. Pricing depends on the services you need.",
        link: { href: "/services#website-care", label: "Explore website care" },
      },
    ],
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

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-white font-sans text-[#17191d] antialiased">
      {/* Compact introduction, consistent with the rest of Jovavo. */}
      <section className="relative isolate overflow-hidden border-b border-[#dce7eb] bg-[#f8fcfd] pb-8 pt-28 sm:pb-10 sm:pt-32">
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
              Your questions.
              <span className="block bg-gradient-to-r from-[#315772] via-[#225d52] to-[#65517b] bg-clip-text text-transparent">
                Straightforward answers.
              </span>
            </h1>
            <div>
              <p className="max-w-lg text-base leading-relaxed text-[#515a65] sm:text-lg">
                Everything you need to know about website pricing, project timelines, what we build and how we support your business.
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link href="/estimate" className={primary}>Get a Free Estimate <Arrow /></Link>
                <Link href="/pricing" className={secondary}>View Pricing <Arrow /></Link>
              </div>
            </div>
          </div>

          <nav aria-label="FAQ categories" className="mt-7 grid gap-2 border-t border-[#315772]/15 pt-4 sm:grid-cols-3 sm:gap-3">
            {categories.map(({ id, title, icon: Icon, border, accent }) => (
              <a
                key={id}
                href={`#${id}`}
                className={`group flex items-center gap-2.5 rounded-xl border bg-white/80 px-4 py-3 text-sm font-semibold transition-colors hover:bg-white ${accent} ${border} ${focus}`}
              >
                <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                <span className="flex-1">{title}</span>
                <ChevronDown size={16} strokeWidth={1.7} aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Grouped native accordions, available without custom client-side state. */}
      <section aria-label="Frequently asked questions" className="py-9 sm:py-12">
        <div className={`${container} space-y-4 sm:space-y-5`}>
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <article
                key={category.id}
                id={category.id}
                aria-labelledby={`${category.id}-title`}
                className={`grid scroll-mt-28 overflow-hidden rounded-[22px] border bg-white lg:grid-cols-[0.72fr_1.28fr] ${category.border}`}
              >
                <header className={`border-b border-[#e4eaf0] p-5 sm:p-6 lg:border-b-0 lg:border-r lg:p-7 ${category.background}`}>
                  <div className={`flex size-11 items-center justify-center rounded-xl border ${category.iconTone}`}>
                    <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
                  </div>
                  <h2 id={`${category.id}-title`} className="mt-4 text-[1.5rem] font-semibold leading-tight tracking-[-0.04em] sm:text-[1.75rem]">
                    {category.title}
                  </h2>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#515a65]">{category.description}</p>
                </header>
                <div className="divide-y divide-[#e4eaf0] px-5 sm:px-6 lg:px-7">
                  {category.questions.map((faq) => (
                    <details key={faq.question} className="group">
                      <summary className={`flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-3 rounded-md py-4 text-sm font-semibold leading-snug transition-colors hover:text-[#315772] sm:text-[15px] [&::-webkit-details-marker]:hidden ${focus}`}>
                        <span>{faq.question}</span>
                        <span aria-hidden="true" className={`flex size-8 shrink-0 items-center justify-center rounded-full border transition-transform duration-200 group-open:rotate-180 ${category.iconTone}`}>
                          <ChevronDown size={16} strokeWidth={1.7} />
                        </span>
                      </summary>
                      <div className="pb-5 pr-4">
                        <p className="max-w-2xl text-sm leading-relaxed text-[#515a65]">{faq.answer}</p>
                        {"link" in faq && faq.link && (
                          <Link href={faq.link.href} className={`group/link mt-3 inline-flex items-center gap-2 text-sm font-semibold hover:underline ${category.accent} ${focus}`}>
                            {faq.link.label}
                            <ArrowUpRight size={15} strokeWidth={1.7} aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    </details>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* One compact help section; the shared footer supplies the larger CTA. */}
      <section className="border-t border-[#dce7eb] bg-[#f7fafc] py-7 sm:py-9">
        <div className={`${container} flex flex-col justify-between gap-4 sm:flex-row sm:items-center`}>
          <div className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#c9dce9] bg-[#e2f0fa] text-[#315772]">
              <CircleHelp size={20} strokeWidth={1.7} aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-xl font-semibold tracking-tight">Still have questions?</h2>
              <p className="mt-1 text-sm leading-relaxed text-[#515a65]">Tell us about your business and we’ll help you find the right next step.</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/contact" className={secondary}>Contact Us <Arrow /></Link>
            <Link href="/estimate" className={primary}>Get a Free Estimate <Arrow /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
