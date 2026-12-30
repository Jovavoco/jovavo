import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  HeartHandshake,
  Megaphone,
  MonitorSmartphone,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Website Design & Digital Services | Jovavo",
  description:
    "Explore affordable website design, e-commerce, custom development, digital marketing and website support from Jovavo.",
};

// One data source defines both the category navigation and service cards.
// Keep these IDs: existing homepage and footer links point to them.
const capabilities = [
  {
    id: "website-design",
    title: "Website Design",
    icon: MonitorSmartphone,
    description: "Professional, responsive websites that reflect your brand and make it easy for customers to reach you.",
    price: "Websites from $499",
    tone: {
      border: "border-[#c9dce9]",
      header: "bg-gradient-to-br from-[#e2f0fa] via-[#f3f9fc] to-white",
      icon: "border-[#c5dce9] bg-white/80 text-[#315772]",
      accent: "text-[#315772]",
      pill: "border-[#c9dce9] bg-[#f1f8fb] text-[#315772]",
    },
    items: [
      { title: "Custom Website Design", description: "Design tailored to your brand and goals." },
      { title: "Business Websites", description: "Professional sites for local and service businesses." },
      { title: "E-Commerce Websites", description: "Online stores with an intuitive shopping experience." },
      { title: "Website Redesigns", description: "Refresh your look, layout and customer experience." },
      { title: "Landing Pages", description: "Focused pages for campaigns, offers and services." },
      { title: "Mobile Optimization", description: "Responsive layouts for every screen size." },
    ],
    href: "/estimate",
    action: "Get a Free Estimate",
  },
  {
    id: "web-development",
    title: "Web Development",
    icon: Code2,
    description: "Custom features and business systems built around your customers, operations and workflow.",
    price: "Custom quote for advanced features",
    tone: {
      border: "border-[#b4d8cc]",
      header: "bg-gradient-to-br from-[#cfece3] via-[#eff8f5] to-white",
      icon: "border-[#b4d8cc] bg-white/80 text-[#225d52]",
      accent: "text-[#225d52]",
      pill: "border-[#b4d8cc] bg-[#eef8f4] text-[#225d52]",
    },
    items: [
      { title: "Custom Development", description: "Features built for your specific business needs." },
      { title: "E-Commerce Platforms", description: "Products, orders, inventory and customer accounts." },
      { title: "Customer Portals", description: "Account areas for customers, orders and services." },
      { title: "Admin Dashboards", description: "Manage your content, products and operations." },
      { title: "Booking Systems", description: "Scheduling and reservation features." },
      { title: "Business Automation", description: "Simplify repetitive workflows and notifications." },
    ],
    href: "/contact",
    action: "Discuss Your Project",
  },
  {
    id: "digital-growth",
    title: "Digital Growth",
    icon: Megaphone,
    description: "Reach the right audience and improve your online presence through advertising, search and analytics.",
    price: "Custom quote based on scope",
    tone: {
      border: "border-[#d9cfe8]",
      header: "bg-gradient-to-br from-[#ece2f6] via-[#f8f4fb] to-white",
      icon: "border-[#d9cce9] bg-white/80 text-[#65517b]",
      accent: "text-[#65517b]",
      pill: "border-[#d9cfe8] bg-[#f8f4fb] text-[#65517b]",
    },
    items: [
      { title: "Google Ads", description: "Reach people searching for what you offer." },
      { title: "Meta Ads", description: "Facebook and Instagram advertising campaigns." },
      { title: "Technical SEO", description: "Improve website structure for search engines." },
      { title: "Local SEO", description: "Help nearby customers discover your business." },
      { title: "Analytics", description: "Understand traffic, user behavior and results." },
      { title: "Conversion Optimization", description: "Improve messaging, calls to action and user flow." },
    ],
    href: "/contact",
    action: "Discuss Digital Growth",
  },
  {
    id: "website-care",
    title: "Website Care",
    icon: HeartHandshake,
    description: "Keep your website current and working well with ongoing maintenance, technical support and updates.",
    price: "Custom quote for ongoing support",
    tone: {
      border: "border-[#cbdde4]",
      header: "bg-gradient-to-br from-[#e5eef3] via-[#f4f8fa] to-white",
      icon: "border-[#cbdde4] bg-white/80 text-[#315772]",
      accent: "text-[#315772]",
      pill: "border-[#cbdde4] bg-[#f2f7fa] text-[#315772]",
    },
    items: [
      { title: "Website Maintenance", description: "Keep your website functional and up to date." },
      { title: "Website Monitoring", description: "Identify issues that may need attention." },
      { title: "Content Updates", description: "Update text, images, products and pages." },
      { title: "Security Updates", description: "Maintain technical updates and dependencies." },
      { title: "Performance", description: "Improve page speed and responsiveness." },
      { title: "Technical Support", description: "Troubleshooting, adjustments and improvements." },
    ],
    href: "/contact",
    action: "Ask About Website Care",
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

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white font-sans text-[#17191d] antialiased">
      {/* Overview and compact category navigation */}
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
              Build your website.
              <span className="block bg-gradient-to-r from-[#315772] via-[#225d52] to-[#65517b] bg-clip-text text-transparent">Grow your business.</span>
            </h1>

            <div>
              <p className="max-w-lg text-base leading-relaxed text-[#515a65] sm:text-lg">
                Custom websites, online stores, digital marketing and technical support — all built around what your business needs.
              </p>
              <p className="mt-3 text-sm text-[#515a65]">
                Website design starts at <strong className="text-[#17191d]">$499</strong> · One-time build fee
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link href="/estimate" className={primary}>Get a Free Estimate <Arrow /></Link>
                <Link href="/pricing" className={secondary}>View Pricing <Arrow /></Link>
              </div>
            </div>
          </div>

          <nav aria-label="Service categories" className="mt-8 grid grid-cols-2 gap-2 border-t border-[#315772]/15 pt-5 lg:grid-cols-4 lg:gap-3">
            {capabilities.map(({ id, title, icon: Icon, tone }) => (
              <a
                key={id}
                href={`#${id}`}
                className={`group flex min-w-0 items-center gap-2 rounded-xl border bg-white/80 p-3 text-sm font-semibold transition hover:border-[#315772] sm:gap-3 sm:p-4 ${tone.border} ${focus}`}
              >
                <Icon size={19} strokeWidth={1.7} aria-hidden="true" className={`shrink-0 ${tone.accent}`} />
                <span className="flex-1 leading-tight">{title}</span>
                <ArrowDown size={15} aria-hidden="true" className="hidden shrink-0 text-[#647180] transition-transform motion-safe:group-hover:translate-y-0.5 sm:block" />
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* All 24 offerings, in four compact and independently addressable cards. */}
      <section aria-label="Services offered" className="py-9 sm:py-12">
        <div className={container}>
          <div className="grid items-stretch gap-5 lg:grid-cols-2">
            {capabilities.map((category) => {
              const Icon = category.icon;
              const { tone } = category;

              return (
                <article
                  key={category.id}
                  id={category.id}
                  aria-labelledby={`${category.id}-title`}
                  className={`flex scroll-mt-28 flex-col overflow-hidden rounded-[22px] border bg-white shadow-[0_8px_26px_rgba(45,65,85,0.045)] ${tone.border}`}
                >
                  <header className={`border-b border-[#e4eaf0] p-5 sm:p-6 ${tone.header}`}>
                    <div className="flex items-center gap-3">
                      <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl border ${tone.icon}`}>
                        <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
                      </span>
                      <h2 id={`${category.id}-title`} className="text-[1.5rem] font-semibold leading-tight tracking-[-0.045em] sm:text-[1.75rem]">
                        {category.title}
                      </h2>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#515a65] sm:text-[15px]">{category.description}</p>
                    <p className={`mt-4 inline-flex rounded-full border px-3 py-1.5 text-xs font-semibold ${tone.pill}`}>
                      {category.price}
                    </p>
                  </header>

                  <ul className="grid flex-1 gap-x-5 gap-y-4 p-5 sm:grid-cols-2 sm:p-6">
                    {category.items.map((item) => (
                      <li key={item.title} className="min-w-0 border-b border-[#edf0f2] pb-3">
                        <h3 className="text-sm font-semibold leading-snug">{item.title}</h3>
                        <p className="mt-1 text-[13px] leading-relaxed text-[#62666d]">{item.description}</p>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center justify-between gap-3 px-5 pb-5 sm:px-6 sm:pb-6">
                    <Link href={category.href} className={`group inline-flex items-center gap-2 text-sm font-semibold hover:underline ${tone.accent} ${focus}`}>
                      {category.action} <Arrow />
                    </Link>
                    {category.id === "web-development" && (
                      <Link href="/pricing" className={`text-xs font-medium text-[#515a65] underline underline-offset-4 ${focus}`}>
                        Standard stores from $1,499
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-4 text-xs leading-relaxed text-[#62666d]">
            Website prices are starting one-time build fees. Hosting, domains, paid integrations, advertising spend and ongoing support are separate. Custom development and ongoing services are quoted based on your confirmed requirements.
          </p>
        </div>
      </section>

      {/* Compact guidance; the shared footer already contains a larger CTA. */}
      <section className="border-t border-[#dce7eb] bg-[#f7fafc] py-7 sm:py-9">
        <div className={`${container} flex flex-col justify-between gap-4 sm:flex-row sm:items-center`}>
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Not sure what you need?</h2>
            <p className="mt-1 text-sm leading-relaxed text-[#515a65]">
              Answer a few questions for a website estimate, or contact us about a service.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link href="/estimate" className={primary}>Find My Website Package <Arrow /></Link>
            <Link href="/process" className={`group inline-flex items-center gap-2 text-sm font-semibold text-[#315772] hover:underline ${focus}`}>How We Work <Arrow /></Link>
            <Link href="/contact" className={`text-sm font-medium text-[#515a65] underline underline-offset-4 ${focus}`}>Contact Us</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
