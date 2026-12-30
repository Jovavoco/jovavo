import Link from "next/link";
import {
  ArrowUpRight,
  AtSign,
  Code2,
  Mail,
  Megaphone,
  MonitorSmartphone,
  ShoppingBag,
} from "lucide-react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Work", href: "/work" },
  { name: "Services", href: "/services" },
  { name: "Pricing", href: "/pricing" },
  { name: "Process", href: "/process" },
  { name: "FAQ", href: "/faq" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const services = [
  {
    name: "Web Design",
    href: "/services#website-design",
    icon: MonitorSmartphone,
    color: "border-[#c5dce9] bg-[#e2f0fa] text-[#315772]",
  },
  {
    name: "E-Commerce",
    href: "/services#web-development",
    icon: ShoppingBag,
    color: "border-[#b4d8cc] bg-[#cfece3] text-[#225d52]",
  },
  {
    name: "Custom Development",
    href: "/services#web-development",
    icon: Code2,
    color: "border-[#d9cce9] bg-[#ece2f6] text-[#65517b]",
  },
  {
    name: "Digital Growth",
    href: "/services#digital-growth",
    icon: Megaphone,
    color: "border-[#c5dce9] bg-[#e2f0fa] text-[#315772]",
  },
];

const socialLinks = [
  {
    name: "Instagram",
    handle: "@jovavo.co",
    href: "https://instagram.com/jovavo.co",
  },
  {
    name: "TikTok",
    handle: "@jovavo.co",
    href: "https://tiktok.com/@jovavo.co",
  },
  {
    name: "X",
    handle: "@jovavoco",
    href: "https://x.com/jovavoco",
  },
];

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315772]";

const footerLink =
  "text-sm leading-relaxed text-[#535d68] transition-colors hover:text-[#225d52] " +
  focus;

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-[#e2e9ed] bg-gradient-to-b from-[#f7fafc] via-white to-white text-[#17191d]">
      <div className="mx-auto max-w-[1440px] px-5 pb-7 pt-10 sm:px-8 sm:pt-12 lg:px-12 xl:px-16">
        {/* Estimate CTA */}
        <div className="relative isolate overflow-hidden rounded-[24px] border border-[#dce7eb] bg-[linear-gradient(115deg,#e2f0fa_0%,#f0f8f5_48%,#ece2f6_100%)] px-6 py-8 sm:px-9 sm:py-10 lg:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-45 [background-image:linear-gradient(to_right,#31577212_1px,transparent_1px),linear-gradient(to_bottom,#31577212_1px,transparent_1px)] [background-size:40px_40px] [mask-image:linear-gradient(to_right,transparent,black)]"
          />

          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-[650px]">
              <h2 className="text-[2rem] font-semibold leading-[1.05] tracking-[-0.055em] sm:text-[2.8rem]">
                Your next website{" "}
                <span className="bg-gradient-to-r from-[#315772] via-[#225d52] to-[#65517b] bg-clip-text text-transparent">
                  starts here.
                </span>
              </h2>
              <p className="mt-3 max-w-[530px] text-sm leading-relaxed text-[#485966] sm:text-base">
                Custom websites starting at $499. Answer a few quick questions
                and find the right website for your business.
              </p>
            </div>

            <div className="flex w-full flex-col items-start gap-2 sm:w-auto">
              <Link
                href="/estimate"
                className={
                  "group inline-flex min-h-[48px] w-full items-center justify-center gap-3 whitespace-nowrap rounded-full bg-[#225d52] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#194b42] sm:w-auto " +
                  focus
                }
              >
                Get a Free Estimate
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.8}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
              <p className="text-xs text-[#485966]">
                Free estimate · No commitment
              </p>
            </div>
          </div>
        </div>

        {/* Main footer navigation */}
        <div className="grid gap-10 py-11 sm:py-14 lg:grid-cols-[1.05fr_0.65fr_0.95fr_1fr] lg:gap-8 xl:gap-12">
          {/* Brand */}
          <div>
            <Link
              href="/"
              aria-label="Jovavo home"
              className={
                "inline-block font-sans text-[34px] font-semibold leading-none tracking-[-0.065em] text-[#17191d] transition-colors hover:text-[#315772] sm:text-[40px] " +
                focus
              }
            >
              jovavo
            </Link>
            <p className="mt-5 max-w-[310px] text-sm leading-relaxed text-[#535d68]">
              Custom websites, e-commerce, digital growth, and business systems
              built around the way your business works.
            </p>
            <Link
              href="/contact"
              className={
                "group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#225d52] transition hover:underline " +
                focus
              }
            >
              Start a Project
              <ArrowUpRight
                size={14}
                strokeWidth={1.7}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          {/* Explore */}
          <nav aria-label="Explore Jovavo">
            <h2 className="mb-4 text-sm font-semibold">Explore</h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-1">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className={footerLink}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services: each icon uses the same accents as pricing. */}
          <nav aria-label="Jovavo services">
            <h2 className="mb-4 text-sm font-semibold">Services</h2>
            <ul className="space-y-3">
              {services.map(({ name, href, icon: Icon, color }) => (
                <li key={name}>
                  <Link
                    href={href}
                    className={"group flex items-center gap-2.5 " + footerLink}
                  >
                    <span
                      className={
                        "flex size-8 shrink-0 items-center justify-center rounded-[9px] border transition-transform duration-200 group-hover:-translate-y-0.5 " +
                        color
                      }
                    >
                      <Icon size={15} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span>{name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact and socials */}
          <div className="min-w-0">
            <h2 className="mb-4 text-sm font-semibold">Connect</h2>
            <a
              href="mailto:contact@jovavo.com"
              className={"flex min-w-0 items-start gap-2.5 " + footerLink}
            >
              <Mail size={16} strokeWidth={1.7} className="mt-0.5 shrink-0 text-[#315772]" />
              <span className="break-words">contact@jovavo.com</span>
            </a>
            <ul className="mt-5 space-y-3.5">
              {socialLinks.map((social, index) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name + " " + social.handle}
                    className={"group flex min-w-0 items-start gap-2.5 " + footerLink}
                  >
                    <AtSign
                      size={16}
                      strokeWidth={1.7}
                      aria-hidden="true"
                      className={
                        "mt-0.5 shrink-0 " +
                        ["text-[#315772]", "text-[#225d52]", "text-[#65517b]"][index]
                      }
                    />
                    <span className="min-w-0">
                      <span className="block font-medium">{social.name}</span>
                      <span className="block break-words text-xs text-[#647180]">
                        {social.handle}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={13}
                      strokeWidth={1.6}
                      className="ml-auto mt-0.5 shrink-0 text-[#647180] opacity-65 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col gap-2 border-t border-[#e2e9ed] pt-5 text-xs leading-relaxed text-[#626e7a] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Jovavo. All Rights Reserved.</p>
          <p>Designed &amp; Developed by Jovavo.</p>
        </div>
      </div>
    </footer>
  );
}
