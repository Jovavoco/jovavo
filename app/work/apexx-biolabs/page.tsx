import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  LayoutDashboard,
  ShoppingBag,
  Smartphone,
  UserRound,
  Users,
  Zap,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Apexx Biolabs Case Study | Jovavo",
  description:
    "Explore Jovavo's custom e-commerce platform for Apexx Biolabs, including customer accounts, inventory, affiliate tools and automated workflows.",
};

const liveWebsite = "https://apexxbiolabs.com";
const websiteImage = "/images/work/apexx-homepagebiolabs.png";

// One reusable layout for the four main areas of the platform.
const features = [
  {
    title: "Customer experience",
    icon: UserRound,
    description: "A convenient account experience for customers.",
    border: "border-[#c9dce9]",
    tone: "bg-gradient-to-br from-[#e2f0fa] via-[#f3f9fc] to-white",
    iconTone: "border-[#c5dce9] bg-white/80 text-[#315772]",
    accent: "text-[#315772]",
    items: [
      { title: "Customer Accounts", description: "Create and manage personal accounts." },
      { title: "Points & Rewards", description: "Manage earned points and rewards." },
      { title: "Order Tracking", description: "Follow active orders and shipping progress." },
      { title: "Order History", description: "View previous purchases." },
      { title: "Favorites", description: "Save products for later." },
    ],
  },
  {
    title: "Business management",
    icon: LayoutDashboard,
    description: "A centralized administrative side for day-to-day operations.",
    border: "border-[#b4d8cc]",
    tone: "bg-gradient-to-br from-[#cfece3] via-[#eff8f5] to-white",
    iconTone: "border-[#b4d8cc] bg-white/80 text-[#225d52]",
    accent: "text-[#225d52]",
    items: [
      { title: "Products", description: "Manage the 47-product catalog featured in this project." },
      { title: "Orders", description: "Manage orders and fulfillment." },
      { title: "Inventory", description: "Keep stock information organized." },
      { title: "Customers", description: "Manage customer accounts and activity." },
      { title: "Promotions", description: "Manage codes, discounts and offers." },
      { title: "Business Dashboard", description: "Organize key business activity." },
    ],
  },
  {
    title: "Affiliate system",
    icon: Users,
    description: "Dedicated tools for affiliate activity and administration.",
    border: "border-[#d9cce9]",
    tone: "bg-gradient-to-br from-[#ece2f6] via-[#f8f4fb] to-white",
    iconTone: "border-[#d9cce9] bg-white/80 text-[#65517b]",
    accent: "text-[#65517b]",
    items: [
      { title: "Affiliate Codes", description: "Individual promotional codes for affiliates." },
      { title: "Affiliate Dashboard", description: "A dedicated area for affiliate activity." },
      { title: "Commission Tracking", description: "Track commissions associated with affiliate codes." },
      { title: "Automated Emails", description: "Communication connected to the program." },
    ],
  },
  {
    title: "Automated workflows",
    icon: Zap,
    description: "Routine platform updates and notifications handled automatically.",
    border: "border-[#cbdde4]",
    tone: "bg-gradient-to-br from-[#e5eef3] via-[#f4f8fa] to-white",
    iconTone: "border-[#cbdde4] bg-white/80 text-[#315772]",
    accent: "text-[#315772]",
    items: [
      { title: "Order confirmations" },
      { title: "Payment updates" },
      { title: "Shipping notifications" },
      { title: "Tracking emails" },
      { title: "Inventory updates" },
      { title: "Affiliate emails" },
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

export default function ApexxBiolabsCaseStudy() {
  return (
    <main className="min-h-screen bg-white font-sans text-[#17191d] antialiased">
      {/* Project introduction and the existing storefront screenshot. */}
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
                Apexx Biolabs
                <span className="rounded-full border border-[#b4d8cc] bg-[#edf8f3] px-2.5 py-1 text-xs text-[#225d52]">Live project</span>
              </p>
              <h1 className="mt-4 text-[clamp(2.65rem,4.8vw,4.65rem)] font-semibold leading-[1.03] tracking-[-0.065em]">
                A custom platform
                <span className="block bg-gradient-to-r from-[#315772] via-[#225d52] to-[#65517b] bg-clip-text text-transparent">built to grow.</span>
              </h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-[#515a65] sm:text-lg">
                A connected e-commerce experience for Apexx Biolabs, from the customer-facing storefront to the administrative tools behind it.
              </p>
              <p className="mt-3 text-sm font-medium text-[#515a65]">
                E-commerce · Web design · Custom development
              </p>

              <div className="mt-5 inline-flex items-center gap-4 rounded-xl border border-[#c9dce9] bg-white/80 px-4 py-3">
                <strong className="text-[2.3rem] font-semibold leading-none tracking-[-0.065em] text-[#315772]">47</strong>
                <div>
                  <p className="text-sm font-semibold">Products in the project catalog</p>
                  <p className="mt-0.5 text-xs text-[#515a65]">One connected platform</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <a href={liveWebsite} target="_blank" rel="noopener noreferrer" className={primary}>
                  Visit Live Website <Arrow />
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
                  <span className="ml-2 text-xs font-medium text-[#62666d]">apexxbiolabs.com</span>
                </div>
                <img
                  src={websiteImage}
                  alt="Apexx Biolabs homepage designed and developed by Jovavo"
                  className="block max-h-[460px] w-full bg-[#081526] object-contain object-center"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-3 px-1 pt-3 text-xs text-[#515a65]">
                <span>Custom storefront design</span>
                <a href={websiteImage} target="_blank" rel="noopener noreferrer" className={`font-semibold text-[#315772] underline underline-offset-2 ${focus}`}>
                  View full screenshot
                </a>
              </figcaption>
            </figure>
          </div>

          <div className="mt-7 grid gap-2 border-t border-[#315772]/15 pt-5 sm:grid-cols-3">
            {[
              { Icon: Smartphone, label: "Mobile-friendly design" },
              { Icon: ShoppingBag, label: "Custom e-commerce" },
              { Icon: Zap, label: "Responsive experience" },
            ].map(({ Icon, label }) => (
              <div key={label} className="flex items-center gap-2.5 text-sm font-medium text-[#315772]">
                <Icon size={18} strokeWidth={1.7} aria-hidden="true" className="shrink-0" />
                {label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brief: the project challenge and the delivered solution. */}
      <section aria-label="Project overview" className="py-9 sm:py-12">
        <div className={`${container} grid gap-4 md:grid-cols-2`}>
          <article className="rounded-[20px] border border-[#dce7eb] bg-white p-5 sm:p-6">
            <p className="text-sm font-semibold text-[#315772]">What they needed</p>
            <h2 className="mt-2 text-[1.6rem] font-semibold leading-tight tracking-[-0.045em] sm:text-[1.85rem]">
              More than a basic online store.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#515a65] sm:text-base">
              Apexx needed a website capable of supporting a growing catalog, customer accounts, inventory, promotions, affiliates and everyday business operations.
            </p>
          </article>
          <article className="rounded-[20px] border border-[#b4d8cc] bg-gradient-to-br from-[#edf8f3] via-white to-white p-5 sm:p-6">
            <p className="text-sm font-semibold text-[#225d52]">What we created</p>
            <h2 className="mt-2 text-[1.6rem] font-semibold leading-tight tracking-[-0.045em] sm:text-[1.85rem]">
              One connected platform.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#515a65] sm:text-base">
              A responsive storefront, customer account experience, business dashboard, affiliate tools and automated updates integrated into a single website.
            </p>
          </article>
        </div>
      </section>

      {/* All original capabilities in four concise, coordinated cards. */}
      <section id="features" aria-labelledby="features-heading" className="scroll-mt-28 border-y border-[#dce7eb] bg-[#f7fafc] py-9 sm:py-12">
        <div className={container}>
          <header className="mb-6">
            <h2 id="features-heading" className="text-[2rem] font-semibold leading-[1.08] tracking-[-0.05em] sm:text-[2.6rem]">
              What powers the website.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#515a65] sm:text-base">
              Four integrated areas designed around the customer experience and the business behind it.
            </p>
          </header>

          <div className="grid items-stretch gap-4 lg:grid-cols-2 lg:gap-5">
            {features.map(({ title, icon: Icon, description, border, tone, iconTone, accent, items }) => (
              <article key={title} className={`flex min-w-0 flex-col overflow-hidden rounded-[22px] border bg-white shadow-[0_8px_26px_rgba(45,65,85,0.045)] ${border}`}>
                <header className={`border-b border-[#e4eaf0] p-5 sm:p-6 ${tone}`}>
                  <div className="flex items-center gap-3">
                    <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl border ${iconTone}`}>
                      <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <h3 className="text-[1.4rem] font-semibold leading-tight tracking-[-0.04em] sm:text-[1.6rem]">
                      {title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#515a65]">{description}</p>
                </header>
                <ul className="grid flex-1 content-start gap-x-5 gap-y-4 p-5 sm:grid-cols-2 sm:p-6">
                  {items.map((item) => (
                    <li key={item.title} className="flex min-w-0 items-start gap-2.5 border-b border-[#edf0f2] pb-3">
                      <Check size={16} strokeWidth={1.9} aria-hidden="true" className={`mt-0.5 shrink-0 ${accent}`} />
                      <div>
                        <p className="text-sm font-semibold leading-snug">{item.title}</p>
                        {"description" in item && item.description && (
                          <p className="mt-1 text-[13px] leading-relaxed text-[#62666d]">{item.description}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Compact project conclusion; the shared footer contains the main CTA. */}
      <section className="py-8 sm:py-10">
        <div className={`${container} flex flex-col justify-between gap-4 sm:flex-row sm:items-center`}>
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Your business, your website.</h2>
            <p className="mt-1 max-w-xl text-sm leading-relaxed text-[#515a65]">
              Need a standard online store or a more advanced custom platform? We’ll help find the right approach for your project.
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
