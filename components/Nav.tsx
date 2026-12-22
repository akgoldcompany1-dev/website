"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, servicePages, site } from "@/lib/site";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";

const EASE = [0.22, 1, 0.36, 1] as const;

function ArrowChevron({ active }: { active: boolean }) {
  return (
    <ChevronDown
      aria-hidden="true"
      strokeWidth={1.6}
      className={`h-3 w-3 shrink-0 -rotate-90 ${active ? "text-gold-bright" : "text-ash"}`}
    />
  );
}

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <div
        className={`pointer-events-none fixed inset-x-0 top-0 z-[60] flex justify-center px-5 transition-all duration-700 sm:px-8 ${
          scrolled ? "pt-3" : "pt-5 sm:pt-6"
        }`}
      >
        <nav
          aria-label="Primary"
          className={`pointer-events-auto flex w-full max-w-7xl items-center justify-between gap-4 rounded-full px-2 py-2 transition-all duration-700 sm:px-2.5 ${
            scrolled
              ? "glass glass-edge glass-gold shadow-float"
              : "border border-transparent bg-ink/40 backdrop-blur-md"
          }`}
        >
          <Link
            href="/"
            aria-label="AK Gold Company — home"
            data-cursor="link"
            className="shrink-0 rounded-full py-1 pl-3.5"
          >
            <Logo variant="compact" className="h-9" />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              const isServices = link.href === "/services";
              return (
                <li key={link.href} className="relative group">
                  <Link
                    href={link.href}
                    data-cursor="link"
                    aria-current={active ? "page" : undefined}
                    className={`type-nav relative inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3 py-2 transition-colors duration-400 ${
                      active ? "text-gold-bright" : "text-bone/65 hover:text-bone"
                    }`}
                  >
                    {link.label}
                    {isServices && (
                      <ChevronDown
                        aria-hidden="true"
                        strokeWidth={1.6}
                        className="h-3 w-3 text-ash transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180"
                      />
                    )}
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        transition={{ duration: 0.5, ease: EASE }}
                        className="absolute inset-x-2 -bottom-px h-px bg-[linear-gradient(90deg,transparent,var(--gold),transparent)]"
                      />
                    )}
                  </Link>

                  {/* Services dropdown: hover for a mouse, focus-within for a
                      keyboard. It is display-only until then, so it can never
                      cover the hero or trap a tap. */}
                  {isServices && (
                    <div className="pointer-events-none invisible absolute left-1/2 top-full w-[18rem] -translate-x-1/2 pt-3 opacity-0 transition-opacity duration-200 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:opacity-100">
                      <div className="glass glass-edge glass-gold overflow-hidden rounded-2xl p-2">
                        <ul aria-label="Services">
                          {servicePages.map((service) => (
                            <li key={service.href}>
                              <Link
                                href={service.href}
                                data-cursor="link"
                                aria-current={
                                  pathname === service.href ? "page" : undefined
                                }
                                className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-[0.92rem] transition-colors ${
                                  pathname === service.href
                                    ? "bg-veil text-gold-bright"
                                    : "text-bone/80 hover:bg-veil hover:text-gold-bright"
                                }`}
                              >
                                {service.label}
                                <ArrowChevron active={pathname === service.href} />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1.5">
            <ThemeToggle />
            <a
              href={site.phoneHref}
              data-track="call"
              data-cursor="link"
              className="hidden items-center gap-2 rounded-full px-3 py-2 text-[0.9375rem] font-medium tracking-[0.01em] text-bone/85 transition-colors duration-400 hover:text-gold-bright xl:inline-flex"
            >
              <Phone className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
              <span className="tabular-nums">{site.phoneDisplay}</span>
            </a>
            <Link
              href="/contact"
              data-cursor="link"
              className="hidden rounded-full bg-[linear-gradient(135deg,#f9edd2,#d8b264_45%,#a67c2c)] px-4 py-2.5 text-[1rem] font-semibold uppercase tracking-[0.06em] text-on-gold transition-all duration-500 hover:brightness-105 xl:inline-flex"
            >
              Get Valued
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="glass glass-edge inline-flex h-10 w-10 items-center justify-center rounded-full text-bone lg:hidden"
            >
              <Menu className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[80] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="absolute inset-0 bg-ink/95 backdrop-blur-2xl" />
            <div className="vignette pointer-events-none absolute inset-0 opacity-80" />
            <div className="relative flex h-full flex-col overflow-y-auto px-5 pb-8 pt-5">
              <div className="flex items-center justify-between gap-3">
                <Logo variant="compact" className="h-10" />
                <div className="flex items-center gap-2">
                  <ThemeToggle />
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close menu"
                    className="glass inline-flex h-10 w-10 items-center justify-center rounded-full text-bone"
                  >
                    <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <nav className="mt-8 flex-1" aria-label="Mobile">
                <ul className="flex flex-col">
                  {navLinks.map((link, index) => (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.05 + index * 0.04,
                        duration: 0.5,
                        ease: EASE,
                      }}
                    >
                      <Link
                        href={link.href}
                        className="flex items-baseline gap-4 border-b border-line-soft py-3"
                      >
                        <span className="text-[0.55rem] tracking-[0.3em] text-gold-bright tabular-nums">
                          0{index + 1}
                        </span>
                        <span className="font-display text-[1.75rem] leading-tight text-bone">
                          {link.label}
                        </span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="mt-6 space-y-3.5">
                <a
                  href={site.phoneHref}
                  data-track="call"
                  className="flex items-center gap-3 text-sm tracking-[0.1em] text-bone/85"
                >
                  <Phone className="h-3.5 w-3.5 text-gold" strokeWidth={1.6} aria-hidden="true" />
                  <span className="tabular-nums">{site.phoneDisplay}</span>
                </a>
                <Link
                  href="/contact"
                  className="flex w-full items-center justify-center rounded-full bg-[linear-gradient(135deg,#f9edd2,#d8b264_45%,#a67c2c)] px-6 py-3.5 text-[1.0625rem] font-semibold uppercase tracking-[0.04em] text-on-gold"
                >
                  Get Your Gold Valued
                </Link>
                <p className="text-[0.6rem] uppercase tracking-[0.28em] text-ash">
                  Gold & Silver Buyers · Hyderabad
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
