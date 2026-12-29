import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  Code2,
  Compass,
  Gauge,
  Globe2,
  Headphones,
  LayoutTemplate,
  Megaphone,
  MonitorSmartphone,
  MousePointerClick,
  Rocket,
  Search,
  ShoppingBag,
  Sparkles,
  Zap,
} from "lucide-react";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Affordable Web Design & Digital Marketing",
  description:
    "Jovavo creates affordable custom websites, online stores, and manages Google and Meta advertising for small and growing businesses. Explore transparent starting prices and request a quote.",
};

const featurePanels = [
  {
    eyebrow: "Web Design & Development",
    icon: MonitorSmartphone,
    title: "Custom websites built around your business.",
    description:
      "From the first impression to the final interaction, we design and develop responsive websites that feel polished, communicate clearly, and give your business a professional presence online.",
    link: "/services#website-design",
    linkText: "Explore Websites",
    features: [
      {
        icon: Sparkles,
        label: "Custom Design",
      },
      {
        icon: MonitorSmartphone,
        label: "Mobile Friendly",
      },
      {
        icon: Gauge,
        label: "Fast Performance",
      },
    ],
  },
  {
    eyebrow: "E-Commerce",
    icon: ShoppingBag,
    title: "Online stores designed around the way customers shop.",
    description:
      "We build e-commerce experiences that make it easy to discover products, navigate collections, shop across devices, and move smoothly from browsing to checkout.",
    link: "/services#web-development",
    linkText: "Explore E-Commerce",
    features: [
      {
        icon: ShoppingBag,
        label: "Custom Storefronts",
      },
      {
        icon: MousePointerClick,
        label: "Shopping Experience",
      },
      {
        icon: Code2,
        label: "Custom Functionality",
      },
    ],
  },
  {
    eyebrow: "Digital Growth",
    icon: Megaphone,
    title: "Bring the right audience to what you've built.",
    description:
      "Jovavo supports your digital presence with Google Ads, Meta advertising, search visibility, analytics, and conversion-focused strategy.",
    link: "/services#digital-growth",
    linkText: "Explore Growth",
    features: [
      {
        icon: Search,
        label: "Google Ads",
      },
      {
        icon: Megaphone,
        label: "Meta Ads",
      },
      {
        icon: BarChart3,
        label: "Analytics",
      },
    ],
  },
];

const processSteps = [
  {
    number: "01",
    title: "Discover",
    icon: Compass,
    description: "Understand your business, goals, and audience.",
  },
  {
    number: "02",
    title: "Structure",
    icon: LayoutTemplate,
    description: "Plan the pages, content, and customer journey.",
  },
  {
    number: "03",
    title: "Design",
    icon: Sparkles,
    description: "Shape the visual direction and user experience.",
  },
  {
    number: "04",
    title: "Develop",
    icon: Code2,
    description: "Build the responsive website and functionality.",
  },
  {
    number: "05",
    title: "Launch",
    icon: Rocket,
    description: "Test, optimize, connect, and go live.",
  },
  {
    number: "06",
    title: "Support",
    icon: Headphones,
    description: "Continue improving as your business grows.",
  },
];

// REVIEW BEFORE PUBLISHING: These are proposed prices and inclusions.
// Update this single list to change the pricing cards and hero starting price.
const plans = [
  {
    name: "Starter",
    price: "$499",
    description: "A professional first website for a small or local business.",
    features: [
      "Up to 3 website pages",
      "Custom design for your business",
      "Mobile-responsive layout",
      "Contact form",
      "Basic SEO setup",
    ],
    featured: false,
    href: "/consultation?project=website",
  },
  {
    name: "Business",
    price: "$999",
    description: "A more complete website for an established or growing business.",
    features: [
      "Up to 7 website pages",
      "Custom responsive design",
      "Lead generation forms",
      "On-page SEO setup",
      "Analytics setup",
    ],
    featured: true,
    href: "/consultation?project=website",
  },
  {
    name: "E-commerce",
    price: "$1,499",
    description: "An online store designed to make selling and shopping simple.",
    features: [
      "Custom storefront",
      "Product and collection pages",
      "Shopping cart and checkout",
      "Payment integration",
      "Shipping configuration",
    ],
    featured: false,
    href: "/consultation?project=website",
  },
];

const projects = [
  {
    name: "Apexx Biolabs",
    category: "Web design · Development · E-commerce",
    image: "/images/work/apexx-biolabs.png",
    href: "/work/apexx-biolabs",
    background: "bg-[#e9e6e7]",
  },
  {
    name: "Willow & Tallow",
    category: "E-commerce · Branding · Web design",
    image: "/images/work/willow-tallow.png",
    href: "/work/willow-and-tallow",
    background: "bg-[#f0eeeb]",
  },
];

const services = [
  {
    icon: MonitorSmartphone,
    title: "Website design",
    description:
      "A professional website that represents your business, works on every screen, and makes it easy for customers to reach you.",
    href: "/services#website-design",
    linkText: "Explore web design",
  },
  {
    icon: ShoppingBag,
    title: "E-commerce",
    description:
      "An online store that makes browsing, buying, and managing your products straightforward.",
    href: "/services#web-development",
    linkText: "Explore online stores",
  },
  {
    icon: Code2,
    title: "Web development",
    description:
      "Custom features, integrations, and functionality built around the way your business works.",
    href: "/services#web-development",
    linkText: "Explore development",
  },
  {
    icon: BarChart3,
    title: "Digital marketing",
    description:
      "Reach the right customers through Google Ads, Meta Ads, search visibility, and analytics.",
    href: "/services#digital-growth",
    linkText: "Explore marketing",
  },
];

const advantages = [
  {
    icon: LayoutTemplate,
    title: "Designed for your business",
    description:
      "Your website is built around your brand, goals, and customers — not a template you have to figure out yourself.",
  },
  {
    icon: Code2,
    title: "We handle the technical work",
    description:
      "From design and development to integrations and launch, we take care of the details so you can run your business.",
  },
  {
    icon: Headphones,
    title: "Work directly with us",
    description:
      "Get clear communication throughout your project and discuss ongoing support when your website goes live.",
  },
];

const faqs = [
  {
    question: "How much does a website cost?",
    answer:
      `Our starter websites begin at ${plans[0].price}, business websites at ${plans[1].price}, and online stores at ${plans[2].price}. Your final quote depends on the number of pages, functionality, and other project requirements. We agree on pricing before work begins.`,
  },
  {
    question: "Are the listed prices monthly or one-time?",
    answer:
      "The listed starting prices are one-time design and development fees. Domain registration, hosting, paid integrations, advertising budgets, and ongoing maintenance may involve separate costs. We clarify these when preparing your quote.",
  },
  {
    question: "Why hire Jovavo instead of building my own website?",
    answer:
      "DIY website builders can be a great option if you have the time and want to manage everything yourself. Jovavo is for businesses that prefer someone to handle the design, development, setup, and launch for them.",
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
    question: "Can I get help after my website launches?",
    answer:
      "Yes. We can discuss ongoing website updates, maintenance, and digital marketing support based on your needs. Any ongoing service costs will be outlined separately.",
  },
];

const container = "mx-auto w-full max-w-[1320px] px-6 sm:px-10 lg:px-14";
const sectionTitle =
  "text-[2.25rem] font-semibold leading-[1.08] tracking-[-0.045em] sm:text-[3rem] lg:text-[3.5rem]";
const primaryButton =
  "group inline-flex min-h-[52px] items-center justify-center gap-3 rounded-lg bg-[#191b20] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#3b4048] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#191b20]";
const secondaryButton =
  "group inline-flex min-h-[52px] items-center justify-center gap-3 rounded-lg border border-[#cfd2d8] bg-white px-6 py-3.5 text-sm font-semibold text-[#191b20] transition-colors hover:border-[#191b20] hover:bg-[#f7f7f8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#191b20]";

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
      className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f5e4e4] text-[12px] font-bold text-[#913f3c]"
    >
      ✓
    </span>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-white font-sans text-[#17191d] antialiased">
      {/* HERO — a focused, airy and visual first impression */}
      <section className="relative isolate overflow-hidden bg-white pb-12 pt-28 sm:pb-16 sm:pt-32 lg:pb-20 lg:pt-36">
        <div className={container}>
          <div className="grid items-center gap-12 lg:grid-cols-[0.93fr_1.07fr] lg:gap-8 xl:gap-14">

            {/* Main offer */}
            <Reveal>
              <div className="relative z-10 max-w-[650px]">
                <p className="mb-6 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#5c575a] sm:text-[13px]">
                  <span className="h-1.5 w-6 shrink-0 rounded-full bg-[#a94d48]" aria-hidden="true" />
                  Web design &amp; development
                </p>

                <h1 className="text-[clamp(2.65rem,4.7vw,4.3rem)] font-semibold leading-[1.025] tracking-[-0.062em] text-[#17191d]">
                  Professional
                  <br />
                  websites.
                  <span className="mt-1 block text-[#a94d48]">
                    Affordable prices.
                  </span>
                </h1>

                <p className="mt-6 max-w-[480px] text-[16px] leading-[1.65] text-[#56565e] sm:text-[18px]">
                  A website that looks great, works beautifully, and fits your budget.
                  We design, develop, and launch it for you.
                </p>

                {/* The price is easy to find, without feeling like a sale banner */}
                <div className="mt-7 flex w-fit items-center gap-4 rounded-[14px] border border-[#e7d8d9] bg-[#fdf9f9] p-3.5 pr-5 sm:gap-5 sm:p-4 sm:pr-6">
                  <div className="flex flex-col">
                    <span className="text-xs font-medium text-[#6b6468] sm:text-sm">
                      Websites from
                    </span>
                    <strong className="mt-1 text-[2.7rem] font-semibold leading-none tracking-[-0.055em] text-[#17191d] sm:text-[3rem]">
                      {plans[0].price}
                    </strong>
                  </div>
                  <span className="h-12 w-px shrink-0 bg-[#e6d6d7]" aria-hidden="true" />
                  <div className="space-y-1 text-xs leading-relaxed text-[#62595e] sm:text-sm">
                    <p className="font-semibold text-[#913f3c]">One-time build fee</p>
                    <p>Clear, upfront pricing</p>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href="#pricing"
                    className="group inline-flex min-h-[54px] items-center justify-center gap-3 rounded-full bg-[#17191d] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#35353b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17191d] sm:px-7"
                  >
                    View pricing <Arrow />
                  </Link>
                  <Link
                    href="/work"
                    className="group inline-flex min-h-[54px] items-center gap-2 rounded-full border border-[#d9d5d7] bg-white px-6 py-3.5 text-sm font-semibold text-[#17191d] transition-colors hover:border-[#a94d48] hover:text-[#913f3c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a94d48] sm:px-7"
                  >
                    See our work <Arrow />
                  </Link>
                </div>

                <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-[#5b5a61]">
                  {["Custom design", "Mobile friendly", "Real support"].map((item) => (
                    <li key={item} className="flex items-center gap-1.5">
                      <span className="text-base font-semibold text-[#a94d48]" aria-hidden="true">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Visual composition: a real project, plus a mobile design concept */}
            <Reveal>
              <div className="relative mx-auto w-full max-w-[700px]">

                {/* A generous visual field, distinct from the white content area */}
                <div
                  className="relative isolate aspect-[1.06/1] overflow-hidden rounded-[30px] border border-[#e8dfe0] sm:aspect-[1.13/1] sm:rounded-[38px] lg:aspect-[1.02/1]"
                  style={{
                    background: "radial-gradient(ellipse at 78% 12%, #efd7d9 0%, transparent 54%), linear-gradient(145deg, #faf7f7 0%, #eee1e3 100%)",
                  }}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-45"
                    style={{
                      backgroundImage: "radial-gradient(#bda3a7 0.7px, transparent 0.7px)",
                      backgroundSize: "20px 20px",
                      maskImage: "linear-gradient(125deg, black, transparent 62%)",
                    }}
                  />
                  <div aria-hidden="true" className="pointer-events-none absolute -right-[30%] -top-[30%] aspect-square w-[110%] rounded-full border border-white/45" />
                  <div aria-hidden="true" className="pointer-events-none absolute -right-[18%] -top-[18%] aspect-square w-[95%] rounded-full border border-white/60" />

                  {/* Main portfolio image in a realistic browser frame */}
                  <Link
                    href={projects[0].href}
                    aria-label="Explore the Apexx Biolabs website project"
                    className="group absolute left-[5%] top-[12%] z-10 w-[87%] overflow-hidden rounded-[11px] border border-[#d8d3d5] bg-white shadow-[0_25px_65px_rgba(40,26,30,0.22)] transition-transform duration-500 motion-safe:hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a94d48] sm:rounded-[16px]"
                  >
                    <div className="flex items-center gap-2 border-b border-[#e9e6e7] bg-white px-3 py-2 sm:gap-3 sm:px-4 sm:py-3">
                      <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#b6b2b5] sm:h-2 sm:w-2" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#d6d2d5] sm:h-2 sm:w-2" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#d6d2d5] sm:h-2 sm:w-2" />
                      </div>
                      <div className="mx-auto w-[58%] truncate rounded-md bg-[#f4f3f4] px-3 py-1 text-center text-[9px] font-medium text-[#656269] sm:text-[11px]">
                        Apexx Biolabs
                      </div>
                      <ArrowUpRight size={15} className="shrink-0 text-[#66636a]" aria-hidden="true" />
                    </div>
                    <img
                      src={projects[0].image}
                      alt="Apexx Biolabs website designed and developed by Jovavo"
                      className="aspect-[1.5/1] w-full object-cover object-center"
                      fetchPriority="high"
                    />
                  </Link>

                  {/* Small, genuinely useful design feature card */}
                  <div className="pointer-events-none absolute bottom-[8%] left-[5%] z-20 flex max-w-[58%] items-center gap-2 rounded-[13px] border border-white/80 bg-white p-2.5 shadow-[0_10px_35px_rgba(58,42,46,0.13)] sm:gap-3 sm:p-3.5">
                    <div className="rounded-lg bg-[#f5e7e8] p-2 text-[#a94d48] sm:p-3">
                      <MonitorSmartphone size={22} strokeWidth={1.7} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold leading-tight text-[#17191d] sm:text-sm">
                        Designed for every screen
                      </p>
                      <p className="mt-1 text-[9px] leading-tight text-[#6a666d] sm:text-xs">
                        Desktop, tablet &amp; mobile
                      </p>
                    </div>
                  </div>

                  {/* Illustrative mobile design concept; no artificial analytics or results */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-[6%] right-[5%] z-30 w-[29%] rounded-[23px] border border-[#3a363c] bg-[#242328] p-[4px] shadow-[0_20px_48px_rgba(38,25,29,0.27)] sm:rounded-[28px] sm:p-[5px]"
                  >
                    <div className="relative aspect-[0.54/1] overflow-hidden rounded-[18px] bg-white sm:rounded-[22px]">
                      <div className="absolute left-1/2 top-1.5 z-10 h-1.5 w-[29%] -translate-x-1/2 rounded-full bg-[#242328]" />
                      <div className="flex items-center justify-between border-b border-[#e8e6e8] px-2 pb-2.5 pt-5 sm:px-3">
                        <span className="text-[8px] font-bold tracking-[-0.04em] sm:text-[11px]">STUDIO.</span>
                        <span className="flex flex-col gap-[3px]">
                          <span className="h-px w-3 bg-[#242328]" />
                          <span className="h-px w-2 bg-[#242328]" />
                        </span>
                      </div>

                      <div className="relative isolate overflow-hidden bg-[#242328] px-2.5 py-4 text-white sm:px-3.5 sm:py-5">
                        <div className="absolute -bottom-8 -right-8 -z-10 h-24 w-24 rounded-full border border-[#b77a7d]/60 sm:h-32 sm:w-32" />
                        <div className="absolute -bottom-6 -right-6 -z-10 h-16 w-16 rounded-full border border-[#b77a7d]/40 sm:h-24 sm:w-24" />
                        <p className="text-[clamp(0.7rem,1.35vw,1rem)] font-semibold leading-[1.1] tracking-[-0.04em]">
                          Build something better.
                        </p>
                        <p className="mt-2 text-[7px] leading-tight text-white/75 sm:text-[9px]">
                          Digital experiences built around your business.
                        </p>
                        <span className="mt-3 inline-flex rounded-full bg-[#eac8ca] px-2 py-1 text-[7px] font-semibold text-[#302629] sm:text-[9px]">
                          Explore
                        </span>
                      </div>
                      <div className="px-2.5 py-3 sm:px-3.5 sm:py-4">
                        <p className="text-[9px] font-semibold sm:text-[12px]">What we do</p>
                        <div className="mt-2 space-y-1.5">
                          <div className="flex items-center gap-1.5 rounded-md border border-[#e9e3e5] bg-[#faf7f7] p-1.5 text-[7px] sm:p-2 sm:text-[9px]">
                            <LayoutTemplate size={11} className="shrink-0 text-[#a94d48]" /> Web design
                          </div>
                          <div className="flex items-center gap-1.5 rounded-md border border-[#e9e3e5] bg-[#faf7f7] p-1.5 text-[7px] sm:p-2 sm:text-[9px]">
                            <Code2 size={11} className="shrink-0 text-[#a94d48]" /> Development
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-1">
                  <p className="text-sm font-medium text-[#5c585e]">Apexx Biolabs · Selected work</p>
                  <Link href={projects[0].href} className="group flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#17191d] hover:text-[#a94d48]">
                    View project <Arrow />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SERVICE SUMMARY — directly beneath the hero */}
      <section aria-label="Our services" className="border-b border-[#e9e6e7] bg-white py-10 sm:py-12">
        <div className={container}>
          <h2 className="text-center text-[1.65rem] font-semibold tracking-[-0.04em] sm:text-[2rem]">
            Website design for every business.
          </h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-3 sm:gap-4">
            {services
              .filter((service) => service.title !== "Web development")
              .map((service) => {
                const Icon = service.icon;
                return (
                  <Link
                    key={service.title}
                    href={service.href}
                    className="group flex min-h-[80px] items-center justify-between gap-3 rounded-xl border border-[#e6e0e2] bg-white p-4 transition-colors hover:border-[#c78481] hover:bg-[#fbf7f7] sm:p-5"
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={24} strokeWidth={1.7} aria-hidden="true" className="shrink-0 text-[#a94d48]" />
                      <span className="text-sm font-semibold sm:text-base">{service.title}</span>
                    </div>
                    <Arrow />
                  </Link>
                );
              })}
          </div>
        </div>
      </section>

      {/* TRANSPARENT PRICING */}
      <section id="pricing" className="scroll-mt-28 bg-[#f7f7f8] py-20 lg:py-28">
        <div className={container}>
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-4 text-sm font-semibold text-[#626977]">Simple, transparent pricing</p>
              <h2 className={sectionTitle}>A website that fits your budget.</h2>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#535963] sm:text-lg">
                Know your starting price before reaching out. Choose the type of website
                that fits your business, and we will build a quote around your needs.
              </p>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3 lg:mt-14 lg:gap-6">
            {plans.map((plan) => (
              <article
                key={plan.name}
                className={`flex h-full flex-col rounded-[24px] border p-6 sm:p-8 ${plan.featured ? "border-[#24272e] bg-[#24272e] text-white shadow-lg" : "border-[#dde0e5] bg-white"}`}
              >
                <h3 className="text-xl font-semibold tracking-tight">{plan.name}</h3>
                <p className={`mt-3 min-h-[72px] text-sm leading-relaxed ${plan.featured ? "text-[#d6d8de]" : "text-[#535963]"}`}>
                  {plan.description}
                </p>
                <p className={`mt-5 text-sm font-medium ${plan.featured ? "text-[#d6d8de]" : "text-[#626977]"}`}>Starting at</p>
                <p className="mt-1 text-[3.1rem] font-semibold leading-none tracking-[-0.06em]">{plan.price}</p>
                <p className={`mt-2 text-sm ${plan.featured ? "text-[#d6d8de]" : "text-[#626977]"}`}>One-time build fee</p>
                <ul className={`mb-8 mt-7 flex flex-1 flex-col gap-4 border-t pt-7 text-sm ${plan.featured ? "border-white/20 text-[#eef0f3]" : "border-[#e9e6e7] text-[#343940]"}`}>
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check /> <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={plan.href}
                  className={plan.featured ? "group inline-flex min-h-[50px] items-center justify-center gap-3 rounded-full bg-[#a94d48] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#8d3935] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" : secondaryButton}
                >
                  Get a free quote <Arrow />
                </Link>
              </article>
            ))}
          </div>
          <div className="mt-6 flex flex-col gap-5 rounded-2xl border border-[#dde0e5] bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div>
              <h3 className="font-semibold">Need something different?</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#535963]">
                Website redesigns, custom functionality, marketing, and ongoing support are quoted around your requirements.
              </p>
            </div>
            <Link href="/consultation" className={secondaryButton}>Request a custom quote <Arrow /></Link>
          </div>
          <p className="mx-auto mt-5 max-w-4xl text-center text-xs leading-relaxed text-[#535963] sm:text-sm">
            Starting prices apply to the scope shown. Final pricing is agreed before work begins.
            Hosting, domains, paid integrations, advertising, and ongoing services may cost extra.
          </p>
        </div>
      </section>

{/* =========================================================
    SELECTED WORK
========================================================= */}

<section id="work" className="scroll-mt-28 bg-[#ffffff] px-5 py-16 sm:px-8 md:px-12 md:py-20 lg:px-16">
  <div className="mx-auto max-w-[1440px]">

    {/* TOP RULE */}
    <div className="mb-10 h-px w-full bg-[#17191d]/10 md:mb-12" />

    <div className="grid gap-10 lg:grid-cols-[0.58fr_2.42fr] lg:gap-14">

      {/* =====================================================
          INTRO
      ===================================================== */}

      <Reveal>
        <div className="flex h-full flex-col justify-between py-1">
          <div>
            <div className="flex items-center gap-3">
              <p className="text-[8px] font-medium uppercase tracking-[0.28em] text-[#17191d]/70">
                Selected Work
              </p>

              <span className="h-px w-8 bg-[#17191d]/20" />
            </div>

            <h2 className="mt-5 max-w-[260px] font-sans text-[2.35rem] font-semibold leading-[1.08] tracking-[-0.035em] text-[#17191d] sm:text-[2.65rem] lg:text-[2.9rem]">
              Real brands.
              <br />
              Real results.
            </h2>

            <p className="mt-5 max-w-[245px] text-[13px] font-normal leading-[1.7] text-[#17191d]/70">
              Selected businesses we&apos;ve partnered with to design,
              develop, and strengthen their online presence.
            </p>
          </div>

          <Link
            href="/work"
            className="group mt-8 inline-flex w-fit items-center gap-2.5 text-[8px] font-medium uppercase tracking-[0.22em] text-[#17191d]/70 transition-colors duration-300 hover:text-[#17191d]"
          >
            <span className="border-b border-[#17191d]/25 pb-1.5 transition-colors duration-300 group-hover:border-[#17191d]">
              View All Work
            </span>

            <ArrowUpRight
              size={11}
              strokeWidth={1.3}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </Reveal>

      {/* =====================================================
          PROJECTS
      ===================================================== */}

      <div className="grid gap-8 md:grid-cols-2 md:gap-6">

        {/* ===================================================
            WILLOW & TALLOW
        =================================================== */}

        <Reveal>
          <Link
            href="/work/willow-and-tallow"
            className="group block"
          >
            {/* IMAGE */}

            <div className="relative aspect-[1.5/1] overflow-hidden bg-[#efedef]">
              <img
                src="/images/work/willow-tallow.png"
                alt="Willow & Tallow website designed by Jovavo"
                className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.018]"
              />

              {/* SUBTLE HOVER OVERLAY */}
              <div className="absolute inset-0 bg-[#17191d]/0 transition-colors duration-500 group-hover:bg-[#17191d]/[0.025]" />
            </div>

            {/* INFO */}

            <div className="flex items-start justify-between gap-5 pt-4">
              <div>
                <h3 className="text-[9px] font-medium uppercase tracking-[0.2em] text-[#17191d]">
                  Willow &amp; Tallow
                </h3>

                <p className="mt-1.5 text-[8px] uppercase tracking-[0.16em] text-[#17191d]/70">
                  E-Commerce · Branding · Web Design
                </p>
              </div>

              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#17191d]/20 text-[#17191d]/65 transition-all duration-300 group-hover:border-[#17191d] group-hover:bg-[#17191d] group-hover:text-white">
                <ArrowUpRight
                  size={10}
                  strokeWidth={1.4}
                  className="transition-transform duration-300 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]"
                />
              </span>
            </div>
          </Link>
        </Reveal>

        {/* ===================================================
            APEXX BIOLABS
        =================================================== */}

        <Reveal>
          <Link
            href="/work/apexx-biolabs"
            className="group block"
          >
            {/* IMAGE */}

            <div className="relative aspect-[1.5/1] overflow-hidden bg-[#17191d]">
              <img
                src="/images/work/apexx-biolabs.png"
                alt="Apexx Biolabs website designed and developed by Jovavo"
                className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.018]"
              />

              {/* SUBTLE HOVER OVERLAY */}
              <div className="absolute inset-0 bg-[#17191d]/0 transition-colors duration-500 group-hover:bg-[#17191d]/[0.025]" />
            </div>

            {/* INFO */}

            <div className="flex items-start justify-between gap-5 pt-4">
              <div>
                <h3 className="text-[9px] font-medium uppercase tracking-[0.2em] text-[#17191d]">
                  Apexx Biolabs
                </h3>

                <p className="mt-1.5 text-[8px] uppercase tracking-[0.16em] text-[#17191d]/70">
                  Web Design · Development · E-Commerce
                </p>
              </div>

              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#17191d]/20 text-[#17191d]/65 transition-all duration-300 group-hover:border-[#17191d] group-hover:bg-[#17191d] group-hover:text-white">
                <ArrowUpRight
                  size={10}
                  strokeWidth={1.4}
                  className="transition-transform duration-300 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]"
                />
              </span>
            </div>
          </Link>
        </Reveal>
      </div>
    </div>
  </div>
</section>

{/* =========================================================
    WHAT WE DO
========================================================= */}

<section id="services" className="scroll-mt-28 bg-[#ffffff] px-5 pb-20 pt-6 sm:px-8 md:px-12 md:pb-24 lg:px-16">
  <div className="mx-auto max-w-[1440px]">

    {/* =====================================================
        SECTION HEADER
    ===================================================== */}

    <Reveal>
      <div className="flex items-center gap-5 border-t border-[#17191d]/10 pt-7">
        <p className="shrink-0 text-[8px] font-medium uppercase tracking-[0.3em] text-[#17191d]/70">
          What We Do
        </p>

        <div className="h-px flex-1 bg-[#17191d]/10" />

        <Link
          href="/services"
          className="group hidden shrink-0 items-center gap-2 text-[8px] font-medium uppercase tracking-[0.22em] text-[#17191d]/70 transition-colors duration-300 hover:text-[#17191d] sm:flex"
        >
          Explore Services

          <ArrowUpRight
            size={10}
            strokeWidth={1.3}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </div>
    </Reveal>

    {/* =====================================================
        INTRO
    ===================================================== */}

    <Reveal>
      <div className="mt-10 grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-end">
        <div>
          <h2 className="max-w-[570px] font-sans text-[2.4rem] font-semibold leading-[1.08] tracking-[-0.04em] text-[#17191d] sm:text-[2.75rem] md:text-[3.05rem]">
            Built for the way
            <br />
            business moves today.
          </h2>
        </div>

        <div className="md:flex md:justify-end">
          <p className="max-w-[430px] text-[13px] font-normal leading-[1.75] text-[#17191d]/70">
            Design, technology, and digital strategy brought together
            to create a stronger, smarter online presence.
          </p>
        </div>
      </div>
    </Reveal>

    {/* =====================================================
        SERVICES
    ===================================================== */}

    <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4">

      {/* ===================================================
          WEB DESIGN
      =================================================== */}

      <Reveal>
        <Link
          href="/services#website-design"
          className="group block border-b border-[#17191d]/10 py-9 md:border-b-0 md:border-r md:px-5 md:first:pl-0 lg:py-0"
        >
          {/* COPY */}

          <div className="min-h-[140px]">
            <h3 className="font-sans text-[1.75rem] font-semibold leading-none tracking-[-0.035em] text-[#17191d] transition-transform duration-500 ease-out group-hover:translate-x-1">
              Web Design
            </h3>

            <p className="mt-4 max-w-[230px] text-[13px] font-normal leading-[1.7] text-[#17191d]/70">
              Distinctive websites built to make your business feel
              polished, memorable, and easy to trust.
            </p>
          </div>

          {/* IMAGE */}

          <div className="relative mt-6 h-[330px] overflow-hidden rounded-[18px] bg-[#efedef] lg:h-[350px] xl:h-[370px]">
            <img
              src="/images/services/web-design.jpg"
              alt="Custom web design by Jovavo"
              className="h-full w-full object-contain object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />

            {/* HOVER TINT */}

            <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />

            {/* HOVER CTA */}

            <div className="absolute inset-x-0 bottom-0 translate-y-4 bg-gradient-to-t from-black/75 via-black/20 to-transparent px-5 pb-5 pt-20 opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100">
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-medium uppercase tracking-[0.22em] text-white">
                  Explore Web Design
                </span>

                <ArrowUpRight
                  size={12}
                  strokeWidth={1.3}
                  className="text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
            </div>
          </div>

          {/* LABEL */}

          <div className="mt-4 flex items-center justify-between gap-4">
            <p className="text-[7px] font-medium uppercase tracking-[0.2em] text-[#17191d]/70">
              Design · UX · Mobile
            </p>

            <ArrowUpRight
              size={10}
              strokeWidth={1.2}
              className="shrink-0 translate-y-1 text-[#17191d]/0 transition-all duration-300 group-hover:translate-y-0 group-hover:text-[#17191d]/70"
            />
          </div>
        </Link>
      </Reveal>

      {/* ===================================================
          E-COMMERCE
      =================================================== */}

      <Reveal>
        <Link
          href="/services#web-development"
          className="group block border-b border-[#17191d]/10 py-9 md:border-b-0 md:px-5 lg:border-r lg:py-0"
        >
          {/* COPY */}

          <div className="min-h-[140px]">
            <h3 className="font-sans text-[1.75rem] font-semibold leading-none tracking-[-0.035em] text-[#17191d] transition-transform duration-500 ease-out group-hover:translate-x-1">
              E-Commerce
            </h3>

            <p className="mt-4 max-w-[230px] text-[13px] font-normal leading-[1.7] text-[#17191d]/70">
              Refined online stores designed to make shopping effortless
              and give your business room to grow.
            </p>
          </div>

          {/* IMAGE */}

          <div className="relative mt-6 h-[330px] overflow-hidden rounded-[18px] bg-[#efedef] lg:h-[350px] xl:h-[370px]">
            <img
              src="/images/services/ecommerce.jpg"
              alt="E-commerce website design by Jovavo"
              className="h-full w-full object-contain object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />

            {/* HOVER TINT */}

            <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />

            {/* HOVER CTA */}

            <div className="absolute inset-x-0 bottom-0 translate-y-4 bg-gradient-to-t from-black/75 via-black/20 to-transparent px-5 pb-5 pt-20 opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100">
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-medium uppercase tracking-[0.22em] text-white">
                  Explore E-Commerce
                </span>

                <ArrowUpRight
                  size={12}
                  strokeWidth={1.3}
                  className="text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
            </div>
          </div>

          {/* LABEL */}

          <div className="mt-4 flex items-center justify-between gap-4">
            <p className="text-[7px] font-medium uppercase tracking-[0.2em] text-[#17191d]/70">
              Storefront · Checkout · Commerce
            </p>

            <ArrowUpRight
              size={10}
              strokeWidth={1.2}
              className="shrink-0 translate-y-1 text-[#17191d]/0 transition-all duration-300 group-hover:translate-y-0 group-hover:text-[#17191d]/70"
            />
          </div>
        </Link>
      </Reveal>

      {/* ===================================================
          DEVELOPMENT
      =================================================== */}

      <Reveal>
        <Link
          href="/services#web-development"
          className="group block border-b border-[#17191d]/10 py-9 md:border-b-0 md:border-r md:px-5 lg:py-0"
        >
          {/* COPY */}

          <div className="min-h-[140px]">
            <h3 className="font-sans text-[1.75rem] font-semibold leading-none tracking-[-0.035em] text-[#17191d] transition-transform duration-500 ease-out group-hover:translate-x-1">
              Development
            </h3>

            <p className="mt-4 max-w-[230px] text-[13px] font-normal leading-[1.7] text-[#17191d]/70">
              Custom systems and functionality built around the way
              your business actually operates.
            </p>
          </div>

          {/* IMAGE */}

          <div className="relative mt-6 h-[330px] overflow-hidden rounded-[18px] bg-[#efedef] lg:h-[350px] xl:h-[370px]">
            <img
              src="/images/services/development.jpg"
              alt="Custom web development by Jovavo"
              className="h-full w-full object-contain object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />

            {/* HOVER TINT */}

            <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />

            {/* HOVER CTA */}

            <div className="absolute inset-x-0 bottom-0 translate-y-4 bg-gradient-to-t from-black/75 via-black/20 to-transparent px-5 pb-5 pt-20 opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100">
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-medium uppercase tracking-[0.22em] text-white">
                  Explore Development
                </span>

                <ArrowUpRight
                  size={12}
                  strokeWidth={1.3}
                  className="text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
            </div>
          </div>

          {/* LABEL */}

          <div className="mt-4 flex items-center justify-between gap-4">
            <p className="text-[7px] font-medium uppercase tracking-[0.2em] text-[#17191d]/70">
              Systems · Automation · Integrations
            </p>

            <ArrowUpRight
              size={10}
              strokeWidth={1.2}
              className="shrink-0 translate-y-1 text-[#17191d]/0 transition-all duration-300 group-hover:translate-y-0 group-hover:text-[#17191d]/70"
            />
          </div>
        </Link>
      </Reveal>

      {/* ===================================================
          DIGITAL GROWTH
      =================================================== */}

      <Reveal>
        <Link
          href="/services#digital-growth"
          className="group block py-9 md:px-5 md:last:pr-0 lg:py-0"
        >
          {/* COPY */}

          <div className="min-h-[140px]">
            <h3 className="font-sans text-[1.75rem] font-semibold leading-none tracking-[-0.035em] text-[#17191d] transition-transform duration-500 ease-out group-hover:translate-x-1">
              Digital Growth
            </h3>

            <p className="mt-4 max-w-[230px] text-[13px] font-normal leading-[1.7] text-[#17191d]/70">
              Search and advertising strategies built to turn visibility
              into measurable business growth.
            </p>
          </div>

          {/* IMAGE */}

          <div className="relative mt-6 h-[330px] overflow-hidden rounded-[18px] bg-[#efedef] lg:h-[350px] xl:h-[370px]">
            <img
              src="/images/services/digital-growth.jpg"
              alt="Digital marketing and growth by Jovavo"
              className="h-full w-full object-contain object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />

            {/* HOVER TINT */}

            <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />

            {/* HOVER CTA */}

            <div className="absolute inset-x-0 bottom-0 translate-y-4 bg-gradient-to-t from-black/75 via-black/20 to-transparent px-5 pb-5 pt-20 opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100">
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-medium uppercase tracking-[0.22em] text-white">
                  Explore Growth
                </span>

                <ArrowUpRight
                  size={12}
                  strokeWidth={1.3}
                  className="text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
            </div>
          </div>

          {/* LABEL */}

          <div className="mt-4 flex items-center justify-between gap-4">
            <p className="text-[7px] font-medium uppercase tracking-[0.2em] text-[#17191d]/70">
              SEO · Google Ads · Meta Ads
            </p>

            <ArrowUpRight
              size={10}
              strokeWidth={1.2}
              className="shrink-0 translate-y-1 text-[#17191d]/0 transition-all duration-300 group-hover:translate-y-0 group-hover:text-[#17191d]/70"
            />
          </div>
        </Link>
      </Reveal>
    </div>

    {/* =====================================================
        MOBILE SERVICES LINK
    ===================================================== */}

    <div className="mt-8 sm:hidden">
      <Link
        href="/services"
        className="group inline-flex items-center gap-2 text-[8px] font-medium uppercase tracking-[0.22em] text-[#17191d]/70 transition-colors duration-300 hover:text-[#17191d]"
      >
        Explore Services

        <ArrowUpRight
          size={10}
          strokeWidth={1.3}
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </Link>
    </div>

  </div>
</section>

      {/* WHY JOVAVO / DONE FOR YOU */}
      <section id="why-jovavo" className="scroll-mt-28 py-20 lg:py-28">
        <div className={container}>
          <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal>
              <div>
                <p className="mb-4 text-sm font-semibold text-[#626977]">Why Jovavo?</p>
                <h2 className={sectionTitle}>You run your business. We build your website.</h2>
                <p className="mt-5 text-base leading-relaxed text-[#535963] sm:text-lg">
                  Website builders are useful if you want to do everything yourself.
                  But you should not have to become a designer or developer just to
                  get your business online.
                </p>
                <Link href="/consultation" className={`${primaryButton} mt-7`}>Talk about your website <Arrow /></Link>
              </div>
            </Reveal>
            <div className="divide-y divide-[#e6e8eb] rounded-[24px] border border-[#e0e2e6] bg-[#f8f9fa] px-6 sm:px-8">
              {advantages.map((advantage) => {
                const Icon = advantage.icon;
                return (
                  <div key={advantage.title} className="flex items-start gap-4 py-7">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f5e4e4] text-[#913f3c]"><Icon size={23} strokeWidth={1.7} aria-hidden="true" /></div>
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight">{advantage.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#535963]">{advantage.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-12 overflow-hidden rounded-[22px] border border-[#e0e2e6]">
            <table className="w-full table-fixed border-collapse text-left text-xs sm:text-sm">
              <caption className="p-5 text-left text-lg font-semibold sm:px-7">Build it yourself or have it built for you?</caption>
              <thead className="border-y border-[#e0e2e6] bg-[#f7f7f8]">
                <tr>
                  <th scope="col" className="w-[34%] p-3 font-semibold sm:p-5">What you get</th>
                  <th scope="col" className="p-3 font-semibold sm:p-5">DIY website builder</th>
                  <th scope="col" className="bg-[#f5e4e4] p-3 font-semibold sm:p-5">Jovavo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e9e6e7]">
                {[
                  ["Design", "Customize it yourself", "Designed for your business"],
                  ["Development & setup", "You configure it", "We handle the build"],
                  ["Time commitment", "Your time and effort", "We do the technical work"],
                  ["Launch", "You test and publish", "We help you go live"],
                ].map(([feature, diy, jovavo]) => (
                  <tr key={feature}>
                    <th scope="row" className="p-3 font-medium sm:p-5">{feature}</th>
                    <td className="p-3 text-[#535963] sm:p-5">{diy}</td>
                    <td className="bg-[#fdf7f7] p-3 font-medium sm:p-5">{jovavo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

{/* =========================================================
    OUR PROCESS
========================================================= */}

<section className="relative overflow-hidden bg-[#ffffff] px-5 pb-20 sm:px-8 md:px-12 lg:px-16">
  <div className="mx-auto max-w-[1440px]">

    {/* =====================================================
        SECTION HEADER
    ===================================================== */}

    <Reveal>
      <div className="flex items-center gap-5 border-t border-[#17191d]/10 pt-7">
        <p className="shrink-0 text-[8px] font-medium uppercase tracking-[0.32em] text-[#17191d]/70">
          Our Process
        </p>

        <div className="h-px flex-1 bg-[#17191d]/10" />

        <Link
          href="/process"
          className="group hidden shrink-0 items-center gap-3 text-[8px] font-medium uppercase tracking-[0.28em] text-[#17191d]/70 transition-colors duration-300 hover:text-[#17191d] sm:flex"
        >
          About Our Process

          <ArrowUpRight
            size={11}
            strokeWidth={1.2}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </div>
    </Reveal>

    {/* =====================================================
        DESKTOP
    ===================================================== */}

    <div className="relative mt-7 hidden min-h-[720px] lg:block">

      {/* ===================================================
          LEFT INTRO
      =================================================== */}

      <Reveal>
        <div className="absolute left-0 top-[175px] z-10 w-[42%]">

          <h2 className="max-w-[520px] font-sans text-[3.8rem] font-semibold leading-[1.02] tracking-[-0.055em] text-[#17191d] xl:text-[4.4rem] 2xl:text-[4.7rem]">
            From idea
            <br />

            <span className="italic">
              to impact.
            </span>
          </h2>

          <div className="mt-14 h-px w-[58px] bg-[#17191d]/50" />

          <p className="mt-7 max-w-[390px] text-[13px] font-normal leading-[1.8] text-[#17191d]/70 xl:text-[14px]">
            A clear process built around
            <br />
            your business — from understanding
            <br />
            the goal to launching the final product.
          </p>

        </div>
      </Reveal>

      {/* ===================================================
          TIMELINE AREA
      =================================================== */}

      <div className="absolute bottom-0 right-0 top-0 w-[61%]">

        {/* =================================================
            SVG CURVE + NODES

            SVG coordinates:
            01 = 225, 70
            02 = 390, 205
            03 = 225, 325
            04 = 395, 445
            05 = 225, 555
            06 = 475, 675
        ================================================= */}

        <svg
          viewBox="0 0 760 740"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          {/* MAIN FLOWING LINE */}

          <path
            d="
              M 225 70

              C 220 125,
                235 155,
                315 178

              C 350 188,
                375 193,
                390 205

              C 430 235,
                430 270,
                365 290

              C 315 305,
                265 305,
                225 325

              C 200 345,
                205 380,
                260 400

              C 310 418,
                360 420,
                395 445

              C 425 470,
                420 505,
                350 525

              C 300 540,
                255 540,
                225 555

              C 195 575,
                215 610,
                290 625

              C 365 640,
                435 645,
                475 675
            "
            fill="none"
            stroke="rgba(23,25,29,0.27)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />

          {/* =================================================
              NODE HALOS
          ================================================= */}

          {[
            [225, 70],
            [390, 205],
            [225, 325],
            [395, 445],
            [225, 555],
            [475, 675],
          ].map(([cx, cy], index) => (
            <g key={index}>

              <circle
                cx={cx}
                cy={cy}
                r="13"
                fill="#ffffff"
                stroke="rgba(23,25,29,0.08)"
                strokeWidth="1"
              />

              <circle
                cx={cx}
                cy={cy}
                r="8"
                fill="#ffffff"
                stroke="rgba(23,25,29,0.25)"
                strokeWidth="1"
              />

              <circle
                cx={cx}
                cy={cy}
                r="4.5"
                fill="#17191d"
              />

            </g>
          ))}
        </svg>

        {/* =================================================
            01 — DISCOVER
        ================================================= */}

        <Reveal>
          <div className="group absolute left-[5%] top-[12px]">

            <span className="block font-sans text-[6.8rem] font-normal leading-none tracking-[-0.07em] text-[#d6bfc1]/75 transition-colors duration-500 group-hover:text-[#b46a65]">
              01
            </span>

            <div className="absolute left-[178px] top-[45px] flex items-start">

              <div className="mt-[7px] h-px w-[62px] bg-[#17191d]/35" />

              <div className="ml-4 w-[190px]">
                <p className="text-[8px] font-semibold uppercase tracking-[0.35em] text-[#17191d]">
                  Discover
                </p>

                <p className="mt-3 text-[11px] font-normal leading-[1.65] text-[#17191d]/70">
                  Understand the business,
                  <br />
                  goals, and audience.
                </p>
              </div>

            </div>
          </div>
        </Reveal>

        {/* =================================================
            02 — STRUCTURE
        ================================================= */}

        <Reveal>
          <div className="group absolute left-[48%] top-[145px]">

            <span className="block font-sans text-[6.8rem] font-normal leading-none tracking-[-0.07em] text-[#d6bfc1]/75 transition-colors duration-500 group-hover:text-[#b46a65]">
              02
            </span>

            <div className="absolute left-[176px] top-[44px] w-[210px]">

              <p className="text-[8px] font-semibold uppercase tracking-[0.35em] text-[#17191d]">
                Structure
              </p>

              <p className="mt-3 text-[11px] font-normal leading-[1.65] text-[#17191d]/70">
                Define the pages, content,
                <br />
                and customer journey.
              </p>

            </div>
          </div>
        </Reveal>

        {/* =================================================
            03 — DESIGN
        ================================================= */}

        <Reveal>
          <div className="group absolute left-[5%] top-[265px]">

            <span className="block font-sans text-[6.8rem] font-normal leading-none tracking-[-0.07em] text-[#d6bfc1]/75 transition-colors duration-500 group-hover:text-[#b46a65]">
              03
            </span>

            <div className="absolute left-[178px] top-[45px] flex items-start">

              <div className="mt-[7px] h-px w-[62px] bg-[#17191d]/35" />

              <div className="ml-4 w-[190px]">
                <p className="text-[8px] font-semibold uppercase tracking-[0.35em] text-[#17191d]">
                  Design
                </p>

                <p className="mt-3 text-[11px] font-normal leading-[1.65] text-[#17191d]/70">
                  Create the visual direction
                  <br />
                  and user experience.
                </p>
              </div>

            </div>
          </div>
        </Reveal>

        {/* =================================================
            04 — DEVELOP
        ================================================= */}

        <Reveal>
          <div className="group absolute left-[49%] top-[385px]">

            <span className="block font-sans text-[6.8rem] font-normal leading-none tracking-[-0.07em] text-[#d6bfc1]/75 transition-colors duration-500 group-hover:text-[#b46a65]">
              04
            </span>

            <div className="absolute left-[176px] top-[44px] w-[210px]">

              <p className="text-[8px] font-semibold uppercase tracking-[0.35em] text-[#17191d]">
                Develop
              </p>

              <p className="mt-3 text-[11px] font-normal leading-[1.65] text-[#17191d]/70">
                Build the website and
                <br />
                custom functionality.
              </p>

            </div>
          </div>
        </Reveal>

        {/* =================================================
            05 — LAUNCH
        ================================================= */}

        <Reveal>
          <div className="group absolute left-[5%] top-[495px]">

            <span className="block font-sans text-[6.8rem] font-normal leading-none tracking-[-0.07em] text-[#d6bfc1]/75 transition-colors duration-500 group-hover:text-[#b46a65]">
              05
            </span>

            <div className="absolute left-[178px] top-[45px] flex items-start">

              <div className="mt-[7px] h-px w-[62px] bg-[#17191d]/35" />

              <div className="ml-4 w-[180px]">
                <p className="text-[8px] font-semibold uppercase tracking-[0.35em] text-[#17191d]">
                  Launch
                </p>

                <p className="mt-3 text-[11px] font-normal leading-[1.65] text-[#17191d]/70">
                  Test, refine, optimize,
                  <br />
                  and go live.
                </p>
              </div>

            </div>
          </div>
        </Reveal>

        {/* =================================================
            06 — SUPPORT
        ================================================= */}

        <Reveal>
          <div className="group absolute left-[58%] top-[610px]">

            <span className="block font-sans text-[6.8rem] font-normal leading-none tracking-[-0.07em] text-[#d6bfc1]/75 transition-colors duration-500 group-hover:text-[#b46a65]">
              06
            </span>

            <div className="absolute left-[176px] top-[43px] w-[205px]">

              <p className="text-[8px] font-semibold uppercase tracking-[0.35em] text-[#17191d]">
                Support
              </p>

              <p className="mt-3 text-[11px] font-normal leading-[1.65] text-[#17191d]/70">
                Improve and evolve
                <br />
                as your business grows.
              </p>

            </div>
          </div>
        </Reveal>

      </div>
    </div>

    {/* =====================================================
        TABLET + MOBILE
    ===================================================== */}

    <div className="mt-12 lg:hidden">

      {/* INTRO */}

      <Reveal>
        <div>

          <h2 className="font-sans text-[3.25rem] font-semibold leading-[1.06] tracking-[-0.05em] text-[#17191d] sm:text-[4.2rem]">
            From idea
            <br />

            <span className="italic">
              to impact.
            </span>
          </h2>

          <div className="mt-9 h-px w-12 bg-[#17191d]/45" />

          <p className="mt-6 max-w-[390px] text-[11.5px] font-normal leading-[1.75] text-[#17191d]/70">
            A clear process built around your business — from understanding
            the goal to launching the final product.
          </p>

        </div>
      </Reveal>

      {/* ===================================================
          MOBILE FLOW
      =================================================== */}

      <div className="relative mt-14">

        {/* CURVED / VERTICAL LINE */}

        <svg
          viewBox="0 0 80 760"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-0 left-0 top-0 h-full w-[55px]"
          aria-hidden="true"
        >
          <path
            d="
              M 27 25
              C 50 85, 50 120, 27 150
              C 4 185, 4 225, 27 260
              C 50 295, 50 335, 27 370
              C 4 405, 4 445, 27 480
              C 50 515, 50 555, 27 590
              C 4 625, 4 675, 27 720
            "
            fill="none"
            stroke="rgba(23,25,29,0.18)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {[
          {
            number: "01",
            title: "Discover",
            description:
              "Understand the business, goals, and audience.",
          },
          {
            number: "02",
            title: "Structure",
            description:
              "Define the pages, content, and customer journey.",
          },
          {
            number: "03",
            title: "Design",
            description:
              "Create the visual direction and user experience.",
          },
          {
            number: "04",
            title: "Develop",
            description:
              "Build the website and custom functionality.",
          },
          {
            number: "05",
            title: "Launch",
            description:
              "Test, refine, optimize, and go live.",
          },
          {
            number: "06",
            title: "Support",
            description:
              "Improve and evolve as your business grows.",
          },
        ].map((step) => (
          <Reveal key={step.number}>

            <div className="group relative flex min-h-[128px] items-center">

              {/* NODE */}

              <div className="relative z-10 flex w-[55px] shrink-0 justify-center">

                <span className="flex h-[19px] w-[19px] items-center justify-center rounded-full border border-[#17191d]/20 bg-[#ffffff] shadow-[0_0_0_5px_rgba(23,25,29,0.025)]">

                  <span className="h-[6px] w-[6px] rounded-full bg-[#17191d] transition-transform duration-500 group-hover:scale-[1.4]" />

                </span>

              </div>

              {/* NUMBER */}

              <span className="w-[90px] shrink-0 font-sans text-[4.3rem] font-normal leading-none tracking-[-0.06em] text-[#d6bfc1]/70 sm:w-[115px] sm:text-[5rem]">
                {step.number}
              </span>

              {/* TEXT */}

              <div className="border-l border-[#17191d]/10 pl-5 sm:pl-7">

                <p className="text-[7.5px] font-semibold uppercase tracking-[0.32em] text-[#17191d]">
                  {step.title}
                </p>

                <p className="mt-2 max-w-[230px] text-[10.5px] font-normal leading-[1.65] text-[#17191d]/70">
                  {step.description}
                </p>

              </div>

            </div>

          </Reveal>
        ))}

      </div>

      {/* MOBILE LINK */}

      <Reveal>
        <Link
          href="/process"
          className="group mt-8 inline-flex items-center gap-3 text-[8px] font-medium uppercase tracking-[0.25em] text-[#17191d]/70 transition-colors duration-300 hover:text-[#17191d]"
        >
          About Our Process

          <ArrowUpRight
            size={10}
            strokeWidth={1.3}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </Reveal>

    </div>

  </div>
</section>

{/* =========================================================
    LEAD GENERATION — START HERE
========================================================= */}

<section className="bg-[#ffffff] px-5 pb-20 sm:px-8 md:px-12 md:pb-24 lg:px-16">
  <div className="mx-auto max-w-[1440px]">

    {/* =====================================================
        HEADER
    ===================================================== */}

    <Reveal>
      <div className="grid gap-8 border-t border-[#17191d]/10 pt-9 md:grid-cols-[1.05fr_0.95fr] md:items-end md:gap-16">

        {/* LEFT */}
        <div>
          <div className="flex items-center gap-5">
            <p className="shrink-0 text-[8px] font-medium uppercase tracking-[0.28em] text-[#17191d]/70">
              Start Here
            </p>

            <div className="h-px w-[120px] bg-[#17191d]/10" />
          </div>

          <h2 className="mt-6 max-w-[560px] font-sans text-[2.75rem] font-semibold leading-[1.08] tracking-[-0.045em] text-[#17191d] sm:text-[3.25rem] md:text-[3rem] lg:text-[4rem]">
            Not sure what
            <br />
            you need yet?
          </h2>
        </div>

        {/* RIGHT */}
        <div className="md:pb-3">
          <p className="max-w-[500px] text-[13px] font-normal leading-[1.8] text-[#17191d]/70 sm:text-[13px]">
            You don&apos;t need to have everything figured out before
            reaching out. Tell us where your business is now, and
            we&apos;ll help you identify the right next step.
          </p>
        </div>
      </div>
    </Reveal>


    {/* =====================================================
        OPTION CARDS
    ===================================================== */}

    <div className="mt-10 grid gap-5 md:grid-cols-3">

      {/* ===================================================
          01 — WEBSITE
      =================================================== */}

      <Reveal>
        <Link
          href="/consultation?project=website"
          className="group flex h-full flex-col overflow-hidden rounded-[12px] bg-[#faf8f8] shadow-[0_10px_30px_rgba(23,25,29,0.045)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(23,25,29,0.075)]"
        >

          {/* IMAGE */}
          <div className="relative h-[190px] w-full shrink-0 overflow-hidden sm:h-[205px] lg:h-[220px]">
            <img
              src="/images/start-website.png"
              alt="Website planning and wireframe sketches"
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.025]"
            />
          </div>

          {/* CONTENT */}
          <div className="flex min-h-[255px] flex-1 flex-col px-7 pb-7 pt-6 sm:px-8">

            <span className="text-[8px] font-medium tracking-[0.2em] text-[#17191d]/70">
              01
            </span>

            <h3 className="mt-4 font-sans text-[1.8rem] font-semibold leading-[1.05] tracking-[-0.03em] text-[#17191d] sm:text-[1.95rem]">
              I need a website.
            </h3>

            <p className="mt-4 max-w-[320px] text-[13px] font-normal leading-[1.7] text-[#17191d]/70 sm:text-[13px]">
              Starting from scratch or ready to replace a site that
              no longer represents your business.
            </p>

            <div className="mt-auto flex items-center gap-3 pt-8 text-[8px] font-medium uppercase tracking-[0.2em] text-[#17191d]/65">
              Tell Us About It

              <ArrowUpRight
                size={12}
                strokeWidth={1.3}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </div>
          </div>
        </Link>
      </Reveal>


      {/* ===================================================
          02 — REDESIGN
      =================================================== */}

      <Reveal>
        <Link
          href="/consultation?project=redesign"
          className="group flex h-full flex-col overflow-hidden rounded-[12px] bg-[#faf8f8] shadow-[0_10px_30px_rgba(23,25,29,0.045)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(23,25,29,0.075)]"
        >

          {/* IMAGE */}
          <div className="relative h-[190px] w-full shrink-0 overflow-hidden sm:h-[205px] lg:h-[220px]">
            <img
              src="/images/start-redesign.png"
              alt="Website redesign displayed on a laptop"
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.025]"
            />
          </div>

          {/* CONTENT */}
          <div className="flex min-h-[255px] flex-1 flex-col px-7 pb-7 pt-6 sm:px-8">

            <span className="text-[8px] font-medium tracking-[0.2em] text-[#17191d]/70">
              02
            </span>

            <h3 className="mt-4 font-sans text-[1.8rem] font-semibold leading-[1.05] tracking-[-0.03em] text-[#17191d] sm:text-[1.95rem]">
              My website needs work.
            </h3>

            <p className="mt-4 max-w-[330px] text-[13px] font-normal leading-[1.7] text-[#17191d]/70 sm:text-[13px]">
              Improve the design, mobile experience, functionality,
              speed, or overall direction of your existing site.
            </p>

            <div className="mt-auto flex items-center gap-3 pt-8 text-[8px] font-medium uppercase tracking-[0.2em] text-[#17191d]/65">
              Explore a Redesign

              <ArrowUpRight
                size={12}
                strokeWidth={1.3}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </div>
          </div>
        </Link>
      </Reveal>


      {/* ===================================================
          03 — GROWTH
      =================================================== */}

      <Reveal>
        <Link
          href="/consultation?project=growth"
          className="group flex h-full flex-col overflow-hidden rounded-[12px] bg-[#faf8f8] shadow-[0_10px_30px_rgba(23,25,29,0.045)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(23,25,29,0.075)]"
        >

          {/* IMAGE */}
          <div className="relative h-[190px] w-full shrink-0 overflow-hidden sm:h-[205px] lg:h-[220px]">
            <img
              src="/images/start-growth.png"
              alt="Digital marketing and website growth analytics"
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.025]"
            />
          </div>

          {/* CONTENT */}
          <div className="flex min-h-[255px] flex-1 flex-col px-7 pb-7 pt-6 sm:px-8">

            <span className="text-[8px] font-medium tracking-[0.2em] text-[#17191d]/70">
              03
            </span>

            <h3 className="mt-4 font-sans text-[1.8rem] font-semibold leading-[1.05] tracking-[-0.03em] text-[#17191d] sm:text-[1.95rem]">
              I want more customers.
            </h3>

            <p className="mt-4 max-w-[330px] text-[13px] font-normal leading-[1.7] text-[#17191d]/70 sm:text-[13px]">
              Build visibility through search, Google Ads, Meta Ads,
              analytics, and a stronger digital strategy.
            </p>

            <div className="mt-auto flex items-center gap-3 pt-8 text-[8px] font-medium uppercase tracking-[0.2em] text-[#17191d]/65">
              Talk About Growth

              <ArrowUpRight
                size={12}
                strokeWidth={1.3}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </div>
          </div>
        </Link>
      </Reveal>
    </div>


    {/* =====================================================
        BOTTOM CTA
    ===================================================== */}

    <Reveal>
      <div className="mt-9 flex flex-col gap-6 border-t border-[#17191d]/10 pt-7 sm:flex-row sm:items-center sm:justify-between">

        <p className="max-w-[520px] text-[13px] font-normal leading-[1.7] text-[#17191d]/70">
          Still unsure? Send us your current website or tell us about
          your business and we&apos;ll point you in the right direction.
        </p>

        <Link
          href="/consultation"
          className="group inline-flex w-fit shrink-0 items-center gap-5 rounded-full bg-[#17191d] px-7 py-4 text-[8px] font-medium uppercase tracking-[0.2em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#3b4048] sm:px-8"
        >
          Get a Free Recommendation

          <ArrowUpRight
            size={12}
            strokeWidth={1.3}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </div>
    </Reveal>
  </div>
</section>

{/* =========================================================
    WORKING WITH JOVAVO
========================================================= */}

<section className="bg-[#ffffff] px-5 py-16 sm:px-8 md:px-12 md:py-20 lg:px-16">
  <div className="mx-auto max-w-[1440px]">

    {/* =====================================================
        TOP — INTRO + FEATURE IMAGE
    ===================================================== */}

    <Reveal>
      <div className="grid gap-8 border-t border-[#17191d]/10 pt-8 lg:grid-cols-[0.94fr_1.06fr] lg:items-end lg:gap-14">

        {/* LEFT — INTRO */}
        <div className="lg:pb-3">
          <p className="text-[8px] font-medium uppercase tracking-[0.3em] text-[#17191d]/70">
            Working With Jovavo
          </p>

          <h2 className="mt-6 max-w-[540px] font-sans text-[3rem] font-semibold leading-[1.06] tracking-[-0.045em] text-[#17191d] sm:text-[3.5rem] md:text-[4rem] lg:text-[4.25rem]">
            Built efficiently.
            <br />
            Communicated
            <br />
            clearly.
          </h2>

          {/* LARGER DESCRIPTION */}
          <p className="mt-7 max-w-[560px] text-[13px] font-normal leading-[1.75] text-[#17191d]/70 sm:text-[14px]">
            A straightforward process built around clear communication,
            thoughtful design, and getting your business online without
            unnecessary delays.
          </p>
        </div>

        {/* RIGHT — FEATURE IMAGE */}
        <div className="relative overflow-hidden rounded-[7px]">
          <div className="relative aspect-[1.95/1]">
            <img
              src="/images/process/process-hero.png"
              alt="Jovavo website strategy, design, and development"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </div>
        </div>

      </div>
    </Reveal>


    {/* =====================================================
        FOUR COLUMN BENEFIT GRID
    ===================================================== */}

    <div className="mt-8 grid border-y border-[#17191d]/10 sm:grid-cols-2 lg:grid-cols-4">

      {/* ===================================================
          01 — COMMUNICATION
      =================================================== */}

      <Reveal>
        <div className="flex h-full flex-col border-b border-[#17191d]/10 py-6 sm:border-r lg:border-b-0 lg:pr-6">

          {/* IMAGE */}
          <div className="relative aspect-[2.05/1] overflow-hidden rounded-[5px]">
            <img
              src="/images/process/communication.png"
              alt="Clear client communication"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </div>

          {/* CONTENT */}
          <div className="flex flex-1 flex-col px-1 pt-5">

            <p className="text-[8px] font-medium uppercase tracking-[0.26em] text-[#17191d]/70">
              Communication
            </p>

            <h3 className="mt-4 font-sans text-[2.05rem] font-semibold leading-[1.08] tracking-[-0.035em] text-[#17191d] sm:text-[2.15rem]">
              Same-day
              <span className="block text-[#17191d]/70">
                responses
              </span>
            </h3>

            {/* LARGER DESCRIPTION */}
            <p className="mt-5 max-w-[270px] text-[13px] font-normal leading-[1.7] text-[#17191d]/70 sm:text-[13px]">
              Questions and project updates answered without leaving
              you waiting for days.
            </p>

            {/* NUMBER */}
            <div className="mt-auto flex items-center gap-5 pt-7">
              <span className="text-[8px] text-[#17191d]/70">
                01
              </span>

              <div className="h-px flex-1 bg-[#17191d]/10" />
            </div>

          </div>
        </div>
      </Reveal>


      {/* ===================================================
          02 — TIMELINE
      =================================================== */}

      <Reveal>
        <div className="flex h-full flex-col border-b border-[#17191d]/10 py-6 sm:pl-6 lg:border-b-0 lg:border-r lg:pr-6">

          {/* IMAGE */}
          <div className="relative aspect-[2.05/1] overflow-hidden rounded-[5px]">
            <img
              src="/images/process/timeline.png"
              alt="Jovavo website project timeline"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </div>

          {/* CONTENT */}
          <div className="flex flex-1 flex-col px-1 pt-5">

            <p className="text-[8px] font-medium uppercase tracking-[0.26em] text-[#17191d]/70">
              Typical Timeline
            </p>

            <h3 className="mt-4 font-sans text-[2.05rem] font-semibold leading-[1.08] tracking-[-0.035em] text-[#17191d] sm:text-[2.15rem]">
              ~2 weeks
              <span className="block text-[#17191d]/70">
                average build
              </span>
            </h3>

            {/* LARGER DESCRIPTION */}
            <p className="mt-5 max-w-[270px] text-[13px] font-normal leading-[1.7] text-[#17191d]/70 sm:text-[13px]">
              Many standard website projects move from kickoff to
              launch in around two weeks.
            </p>

            {/* NUMBER */}
            <div className="mt-auto flex items-center gap-5 pt-7">
              <span className="text-[8px] text-[#17191d]/70">
                02
              </span>

              <div className="h-px flex-1 bg-[#17191d]/10" />
            </div>

          </div>
        </div>
      </Reveal>


      {/* ===================================================
          03 — DESIGN
      =================================================== */}

      <Reveal>
        <div className="flex h-full flex-col border-b border-[#17191d]/10 py-6 sm:border-r sm:pr-6 lg:border-b-0 lg:pl-6">

          {/* IMAGE */}
          <div className="relative aspect-[2.05/1] overflow-hidden rounded-[5px]">
            <img
              src="/images/process/custom-design.png"
              alt="Custom brand and website design"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </div>

          {/* CONTENT */}
          <div className="flex flex-1 flex-col px-1 pt-5">

            <p className="text-[8px] font-medium uppercase tracking-[0.26em] text-[#17191d]/70">
              Design
            </p>

            <h3 className="mt-4 font-sans text-[2.05rem] font-semibold leading-[1.08] tracking-[-0.035em] text-[#17191d] sm:text-[2.15rem]">
              100%
              <span className="block text-[#17191d]/70">
                custom
              </span>
            </h3>

            {/* LARGER DESCRIPTION */}
            <p className="mt-5 max-w-[270px] text-[13px] font-normal leading-[1.7] text-[#17191d]/70 sm:text-[13px]">
              Designed around your brand and business instead of
              forcing you into a generic template.
            </p>

            {/* NUMBER */}
            <div className="mt-auto flex items-center gap-5 pt-7">
              <span className="text-[8px] text-[#17191d]/70">
                03
              </span>

              <div className="h-px flex-1 bg-[#17191d]/10" />
            </div>

          </div>
        </div>
      </Reveal>


      {/* ===================================================
          04 — SUPPORT
      =================================================== */}

      <Reveal>
        <div className="flex h-full flex-col py-6 sm:pl-6">

          {/* IMAGE */}
          <div className="relative aspect-[2.05/1] overflow-hidden rounded-[5px]">
            <img
              src="/images/process/support.png"
              alt="Ongoing website support"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </div>

          {/* CONTENT */}
          <div className="flex flex-1 flex-col px-1 pt-5">

            <p className="text-[8px] font-medium uppercase tracking-[0.26em] text-[#17191d]/70">
              After Launch
            </p>

            <h3 className="mt-4 font-sans text-[2.05rem] font-semibold leading-[1.08] tracking-[-0.035em] text-[#17191d] sm:text-[2.15rem]">
              Ongoing
              <span className="block text-[#17191d]/70">
                support
              </span>
            </h3>

            {/* LARGER DESCRIPTION */}
            <p className="mt-5 max-w-[270px] text-[13px] font-normal leading-[1.7] text-[#17191d]/70 sm:text-[13px]">
              Your relationship with Jovavo doesn&apos;t have to end
              the moment your website goes live.
            </p>

            {/* NUMBER */}
            <div className="mt-auto flex items-center gap-5 pt-7">
              <span className="text-[8px] text-[#17191d]/70">
                04
              </span>

              <div className="h-px flex-1 bg-[#17191d]/10" />
            </div>

          </div>
        </div>
      </Reveal>

    </div>


    {/* =====================================================
        BOTTOM CTA
    ===================================================== */}

    <Reveal>
      <div className="flex flex-col gap-5 pt-6 sm:flex-row sm:items-center sm:justify-between">

        <p className="text-[10px] font-normal leading-[1.65] text-[#17191d]/70 sm:text-[13px]">
          Timelines vary depending on project size, content, and functionality.
        </p>

        <Link
          href="/consultation"
          className="group inline-flex w-fit items-center gap-4 text-[8px] font-medium uppercase tracking-[0.24em] text-[#17191d]/70 transition-colors duration-300 hover:text-[#17191d]"
        >
          Discuss Your Project

          <ArrowUpRight
            size={11}
            strokeWidth={1.3}
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </Link>

      </div>
    </Reveal>

  </div>
</section>

      {/* =========================================================
          CTA
      ========================================================= */}

      {/* FAQ */}
      <section id="faq" className="scroll-mt-28 border-t border-[#e6e8eb] bg-[#f7f7f8] py-20 lg:py-28">
        <div className={container}>
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <Reveal>
              <div>
                <h2 className={sectionTitle}>Frequently asked questions.</h2>
                <p className="mt-5 text-base leading-relaxed text-[#535963]">Still have questions? We are happy to discuss your project.</p>
                <Link href="/consultation" className={`${secondaryButton} mt-7`}>Get in touch <Arrow /></Link>
              </div>
            </Reveal>
            <div className="divide-y divide-[#dfe1e6] rounded-[22px] border border-[#dfe1e6] bg-white px-5 sm:px-8">
              {faqs.map((faq) => (
                <details key={faq.question} className="group py-5 sm:py-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#e2e4e8] text-xl font-normal text-[#363b43] transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-4 pr-5 text-sm leading-relaxed text-[#535963]">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

{/* =========================================================
    HERO
========================================================= */}

<section className="bg-[#ffffff] px-5 pb-16 pt-14 sm:px-8 sm:pt-16 md:px-12 md:pb-20 md:pt-20 lg:px-16">
  <div className="mx-auto max-w-[1440px]">

    <Reveal>
      <div className="overflow-hidden rounded-[32px] border border-[#17191d]/10 bg-[#faf7f7]">

        <div className="grid lg:grid-cols-[1.08fr_0.92fr]">

          {/* =================================================
              LEFT SIDE
          ================================================= */}

          <div className="relative px-7 py-12 sm:px-10 sm:py-14 md:px-14 md:py-16 lg:px-16 lg:py-20 xl:px-20 xl:py-24">

            {/* EYEBROW */}

            <div className="flex items-center gap-5">

              <div className="flex h-[48px] w-[48px] items-center justify-center rounded-[15px] bg-[#f4e7e8]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-[19px] w-[19px]"
                  aria-hidden="true"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="8.5"
                    stroke="currentColor"
                    strokeWidth="1.3"
                  />
                  <path
                    d="M7.8 7.7c1.1.2 2 .8 2.5 1.8.6 1.2.2 2.3-.3 3.2-.4.8-.3 1.7.4 2.4.6.6 1.5.9 2.4 1.1"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M13.3 4.2c-.2 1.3.2 2.3 1.2 3 .7.5 1.6.6 2.4.9 1 .4 1.7 1.2 1.9 2.3"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M15.5 13.1c-1 .1-1.7.6-2.1 1.4-.5 1-.2 2 .2 2.9"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div className="flex items-center gap-4">
                <p className="text-[8px] font-medium uppercase tracking-[0.32em] text-[#17191d]/70">
                  Start a Project
                </p>

                <div className="hidden h-px w-[55px] bg-[#17191d]/35 sm:block" />
              </div>

            </div>


            {/* HEADLINE */}

            <h2 className="mt-10 max-w-[680px] font-sans text-[3rem] font-semibold leading-[1.06] tracking-[-0.055em] text-[#17191d] sm:text-[3.5rem] md:text-[3.8rem] lg:text-[3.7rem] xl:text-[4rem] 2xl:text-[4.4rem]">
              Your website
              <br />
              should do more
              <br />
              than{" "}

              <span className="italic text-[#17191d]/70">
                look good.
              </span>
            </h2>


            {/* DESCRIPTION */}

            <p className="mt-8 max-w-[570px] text-[13px] font-normal leading-[1.75] text-[#17191d]/70 sm:text-[13px] xl:text-[14px]">
              From custom websites and e-commerce to digital advertising,
              Jovavo creates thoughtful digital experiences built around
              your business and its growth.
            </p>


            {/* CTA */}

            <Link
              href="/consultation"
              className="group mt-8 inline-flex items-center gap-8 rounded-full bg-[#17191d] px-7 py-[15px] text-[10px] font-medium text-[#ffffff] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#a94d48]"
            >
              Get a Free Quote

              <ArrowUpRight
                size={13}
                strokeWidth={1.4}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>

          </div>


          {/* =================================================
              RIGHT SIDE
          ================================================= */}

          <div className="relative border-t border-[#17191d]/10 px-7 py-4 sm:px-10 md:px-14 lg:border-l lg:border-t-0 lg:px-12 lg:py-16 xl:px-16 xl:py-20">

            <div className="flex h-full flex-col justify-center">

              {/* =================================================
                  DRIVE GROWTH
              ================================================= */}

              <div className="group grid grid-cols-[58px_1fr] gap-5 border-b border-[#17191d]/10 py-7 first:pt-3 lg:grid-cols-[62px_1fr] lg:gap-6 lg:py-8">

                <div className="flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[#f4e7e8] transition-transform duration-500 group-hover:-translate-y-1 lg:h-[58px] lg:w-[58px]">

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-[20px] w-[20px]"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 19v-5h4v5H5ZM10 19V9h4v10h-4ZM15 19V4h4v15h-4Z"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinejoin="round"
                    />
                  </svg>

                </div>

                <div className="pt-1">

                  <p className="text-[8px] font-semibold uppercase tracking-[0.32em] text-[#17191d] sm:text-[8.5px]">
                    Drive Growth
                  </p>

                  <p className="mt-3 max-w-[330px] text-[13px] font-normal leading-[1.65] text-[#17191d]/70 sm:text-[13px]">
                    Websites and advertising designed to bring in more
                    customers.
                  </p>

                </div>

              </div>


              {/* =================================================
                  BUILT AROUND YOU
              ================================================= */}

              <div className="group grid grid-cols-[58px_1fr] gap-5 border-b border-[#17191d]/10 py-7 lg:grid-cols-[62px_1fr] lg:gap-6 lg:py-8">

                <div className="flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[#f4e7e8] transition-transform duration-500 group-hover:-translate-y-1 lg:h-[58px] lg:w-[58px]">

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-[21px] w-[21px]"
                    aria-hidden="true"
                  >
                    <circle
                      cx="12"
                      cy="8"
                      r="3"
                      stroke="currentColor"
                      strokeWidth="1.4"
                    />

                    <path
                      d="M6.5 19c.5-3.1 2.5-5 5.5-5s5 1.9 5.5 5"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />

                    <path
                      d="M5.5 10.5c-1.7.7-2.7 2.1-3 4M18.5 10.5c1.7.7 2.7 2.1 3 4"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                  </svg>

                </div>

                <div className="pt-1">

                  <p className="text-[8px] font-semibold uppercase tracking-[0.32em] text-[#17191d] sm:text-[8.5px]">
                    Built Around You
                  </p>

                  <p className="mt-3 max-w-[330px] text-[13px] font-normal leading-[1.65] text-[#17191d]/70 sm:text-[13px]">
                    A tailored approach based on your goals, audience,
                    and industry.
                  </p>

                </div>

              </div>


              {/* =================================================
                  THOUGHTFUL DESIGN
              ================================================= */}

              <div className="group grid grid-cols-[58px_1fr] gap-5 border-b border-[#17191d]/10 py-7 lg:grid-cols-[62px_1fr] lg:gap-6 lg:py-8">

                <div className="flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[#f4e7e8] transition-transform duration-500 group-hover:-translate-y-1 lg:h-[58px] lg:w-[58px]">

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-[21px] w-[21px]"
                    aria-hidden="true"
                  >
                    <rect
                      x="4"
                      y="5"
                      width="16"
                      height="11"
                      rx="1.5"
                      stroke="currentColor"
                      strokeWidth="1.4"
                    />

                    <path
                      d="M2.5 19h19"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                  </svg>

                </div>

                <div className="pt-1">

                  <p className="text-[8px] font-semibold uppercase tracking-[0.32em] text-[#17191d] sm:text-[8.5px]">
                    Thoughtful Design
                  </p>

                  <p className="mt-3 max-w-[330px] text-[13px] font-normal leading-[1.65] text-[#17191d]/70 sm:text-[13px]">
                    Clean, modern, and strategic design that builds trust
                    and converts.
                  </p>

                </div>

              </div>


              {/* =================================================
                  REAL SUPPORT
              ================================================= */}

              <div className="group grid grid-cols-[58px_1fr] gap-5 py-7 last:pb-3 lg:grid-cols-[62px_1fr] lg:gap-6 lg:py-8">

                <div className="flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[#f4e7e8] transition-transform duration-500 group-hover:-translate-y-1 lg:h-[58px] lg:w-[58px]">

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-[21px] w-[21px]"
                    aria-hidden="true"
                  >
                    <path
                      d="M13.2 2.8 6.5 13h5l-.7 8.2L17.5 11h-5l.7-8.2Z"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinejoin="round"
                    />
                  </svg>

                </div>

                <div className="pt-1">

                  <p className="text-[8px] font-semibold uppercase tracking-[0.32em] text-[#17191d] sm:text-[8.5px]">
                    Real Support
                  </p>

                  <p className="mt-3 max-w-[330px] text-[13px] font-normal leading-[1.65] text-[#17191d]/70 sm:text-[13px]">
                    A long-term partner invested in your success after
                    launch.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </Reveal>

  </div>
</section>
    </main>
  );
}
