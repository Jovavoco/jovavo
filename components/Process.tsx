"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navigation = [
  { name: "Work", href: "/work" },
  { name: "Services", href: "/services" },
  { name: "Pricing", href: "/pricing" },
  { name: "Process", href: "/process" },
  { name: "About", href: "/about" },
];

const estimateHref = "/estimate";

const estimateButton =
  "group inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#24445d] bg-[linear-gradient(115deg,#315772,#24445d)] font-semibold text-white shadow-[0_3px_10px_rgba(36,68,93,0.16)] transition-all duration-200 hover:shadow-[0_5px_16px_rgba(36,68,93,0.24)] motion-safe:hover:-translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315772]";

export default function Navbar() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const desktopMedia = window.matchMedia("(min-width: 1024px)");

    const handleResize = () => {
      if (desktopMedia.matches) setMenuOpen(false);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handleOutsidePress = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    };

    handleResize();
    desktopMedia.addEventListener("change", handleResize);
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handleOutsidePress);

    return () => {
      desktopMedia.removeEventListener("change", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handleOutsidePress);
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-2 z-50 isolate mx-auto w-[calc(100%_-_16px)] max-w-[1320px] rounded-[22px] border font-sans text-[#17191d] backdrop-blur-2xl backdrop-saturate-150 transition-[background-color,border-color,box-shadow] duration-300 sm:top-3 sm:w-[calc(100%_-_40px)] lg:w-[calc(100%_-_80px)] ${
        menuOpen
          ? "border-[#dce7eb] bg-white/95 shadow-[0_18px_45px_rgba(36,68,93,0.13)]"
          : scrolled
            ? "border-[#dce7eb] bg-white/95 shadow-[0_8px_28px_rgba(36,68,93,0.10)] supports-[backdrop-filter]:bg-white/85"
            : isHomePage
              ? "border-white/90 bg-white/95 shadow-[0_6px_24px_rgba(36,68,93,0.06)] supports-[backdrop-filter]:bg-white/70"
              : "border-[#dce7eb] bg-white/95 shadow-[0_6px_24px_rgba(36,68,93,0.06)] supports-[backdrop-filter]:bg-white/85"
      }`}
    >
      {/* Subtle, restrained accent under the glass, matching the homepage. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-[#b4d8cc]/80 to-transparent"
      />

      <nav
        aria-label="Main navigation"
        className="flex h-[64px] items-center justify-between gap-2 px-3 min-[375px]:gap-3 min-[375px]:px-4 sm:px-6 lg:grid lg:h-[68px] lg:grid-cols-[1fr_auto_1fr] lg:gap-5 xl:px-8"
      >
        {/* BRAND */}
        <Link
          href="/"
          aria-label="Jovavo home"
          onClick={() => setMenuOpen(false)}
          className="w-fit shrink-0 rounded-sm font-sans text-[29px] font-semibold leading-none tracking-[-0.065em] text-[#17191d] transition-colors hover:text-[#315772] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315772] sm:text-[32px]"
        >
          jovavo
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-5 lg:flex xl:gap-7">
          {navigation.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`group relative whitespace-nowrap rounded-sm py-3 text-[13px] font-medium tracking-[-0.01em] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315772] xl:text-[14px] ${
                  active
                    ? "text-[#24445d] font-semibold"
                    : "text-[#515a65] hover:text-[#17191d]"
                }`}
              >
                {item.name}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-1 h-[2px] origin-center rounded-full bg-[#315772] transition-transform duration-200 ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* DESKTOP ESTIMATE BUTTON */}
        <div className="hidden justify-self-end lg:block">
          <Link
            href={estimateHref}
            aria-current={isActive(estimateHref) ? "page" : undefined}
            className={`${estimateButton} min-h-[42px] px-[18px] py-2.5 text-[13px] xl:px-5`}
          >
            Get a Free Estimate
            <ArrowUpRight
              aria-hidden="true"
              size={16}
              strokeWidth={1.8}
              className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* MOBILE CONTROLS */}
        <div className="flex min-w-0 items-center gap-2 sm:gap-3 lg:hidden">
          <Link
            href={estimateHref}
            onClick={() => setMenuOpen(false)}
            aria-current={isActive(estimateHref) ? "page" : undefined}
            className={`${estimateButton} min-h-[40px] px-3 py-2.5 text-[11px] min-[375px]:text-[12px] sm:px-5 sm:text-[13px]`}
          >
            <span className="sm:hidden">Free Estimate</span>
            <span className="hidden sm:inline">Get a Free Estimate</span>
            <ArrowUpRight
              aria-hidden="true"
              size={14}
              strokeWidth={1.8}
              className="hidden min-[375px]:block"
            />
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="jovavo-mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className={`flex size-10 shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315772] ${
              menuOpen
                ? "border-[#c9dce9] bg-[#e2f0fa] text-[#315772]"
                : "border-[#dce7eb] bg-white/80 text-[#17191d] hover:bg-[#f0f7fb]"
            }`}
          >
            {menuOpen ? (
              <X aria-hidden="true" size={20} strokeWidth={1.7} />
            ) : (
              <Menu aria-hidden="true" size={20} strokeWidth={1.7} />
            )}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div
        id="jovavo-mobile-menu"
        hidden={!menuOpen}
        className="max-h-[calc(100dvh_-_88px)] overflow-y-auto rounded-b-[22px] border-t border-[#dce7eb] px-3 pb-4 pt-2 sm:px-5 lg:hidden"
      >
        <nav aria-label="Mobile navigation" className="space-y-1">
          {navigation.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`group flex min-h-[48px] items-center justify-between gap-4 rounded-xl px-4 py-3 text-[15px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315772] ${
                  active
                    ? "bg-[#e2f0fa] text-[#24445d]"
                    : item.name === "Pricing"
                      ? "bg-[#edf8f3]/70 text-[#225d52] hover:bg-[#cfece3]"
                      : "text-[#515a65] hover:bg-[#f0f7fb] hover:text-[#17191d]"
                }`}
              >
                {item.name}
                <ArrowUpRight
                  aria-hidden="true"
                  size={16}
                  strokeWidth={1.6}
                  className="shrink-0 text-[#315772]/60 transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                />
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
