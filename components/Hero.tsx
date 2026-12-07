"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Phone, Star } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { CtaLink } from "@/components/ui";
import { site, waLink } from "@/lib/site";

/**
 * The 3D sculpture pulls in three.js and runs a continuous render loop, which
 * is far too expensive for the phone traffic this site depends on. It is now
 * loaded only on desktop; below 1024px the hero uses the CSS-only studio
 * (halo, rings, gradient) that already suited the faded mobile treatment.
 */
const HeroVisual = dynamic(
  () => import("@/components/HeroVisual").then((mod) => mod.HeroVisual),
  { ssr: false },
);

const strip = [
  "Gold Buying",
  "Gold Valuation",
  "Instant Cash",
  "Trusted Gold Deals",
  "Telangana, India",
  "Transparent Process",
];

export function Hero() {
  const reduced = useReducedMotion();
  const [showVisual, setShowVisual] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const sync = () => setShowVisual(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return (
    <section id="home" className="grain relative isolate bg-ink">
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(55%_45%_at_74%_40%,rgba(216,178,100,0.09),transparent_70%)]" />

      {showVisual ? (
        <HeroVisual className="hero-visual absolute right-0 top-0 z-0 h-[50svh] w-full lg:top-0 lg:h-full lg:w-[62%]" />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 z-0 h-[50svh] w-full lg:h-full lg:w-[62%]"
        >
          <div className="absolute inset-0 overflow-hidden">
            <div className="hero-halo absolute left-1/2 top-1/2 aspect-square w-[88%] max-w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl" />
            <div className="absolute left-1/2 top-1/2 aspect-square w-[68%] max-w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/15" />
            <div className="absolute left-1/2 top-1/2 aspect-square w-[55%] max-w-[27rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line-soft" />
            <div className="hero-contact absolute bottom-[14%] left-1/2 h-14 w-[46%] -translate-x-1/2 rounded-[50%] blur-2xl" />
          </div>
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink via-ink/70 to-transparent lg:hidden" />
        </div>
      )}

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-3.25rem)] w-full max-w-7xl flex-col justify-center px-5 pb-6 pt-24 sm:px-8 lg:pb-7 lg:pt-24">
        <div className="max-w-[40rem]">
          <div className="flex items-center gap-3">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold/70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold-bright" />
            </span>
            <span className="eyebrow">Gold Buyers in Hyderabad — Five Branches</span>
          </div>

          <h1 className="type-hero mt-5 font-display text-bone">
            <span className="block">Gold Buyers in</span>
            <span className="block">Hyderabad.</span>
            <span className="text-gold-gradient block">Instant Cash.</span>
          </h1>

          <p className="mt-5 max-w-[32rem] text-[0.93rem] leading-[1.75] text-ash sm:text-[0.97rem]">
            Sell old, broken or pledged gold at any of our five Hyderabad
            branches. Free purity testing in front of you, a price based on
            today&apos;s market rate, and payment the same day.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <CtaLink href={waLink()} external ariaLabel="Get your gold valued on WhatsApp">
              Get Your Gold Valued
            </CtaLink>
            <CtaLink href="/contact" variant="glass">
              Contact Us
            </CtaLink>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line-soft pt-5">
            <div className="flex items-center gap-3">
              <Star className="h-3.5 w-3.5 fill-gold text-gold" strokeWidth={1} aria-hidden="true" />
              <div>
                <p className="font-display text-lg leading-none tracking-[0.02em] text-bone tabular-nums">
                  4.9–5.0
                </p>
                <p className="mt-1.5 text-[0.52rem] uppercase tracking-[0.22em] text-ash">
                  Google ratings
                </p>
              </div>
            </div>
            <div className="hidden h-8 w-px bg-line sm:block" />
            <div>
              <p className="font-display text-lg leading-none tracking-[0.06em] text-bone tabular-nums">
                05
              </p>
              <p className="mt-1.5 text-[0.52rem] uppercase tracking-[0.22em] text-ash">
                Hyderabad branches
              </p>
            </div>
            <div className="hidden h-8 w-px bg-line sm:block" />
            <a href={site.phoneHref} data-cursor="link" className="group flex items-center gap-3">
              <Phone
                className="h-3.5 w-3.5 text-gold transition-transform duration-500 group-hover:-rotate-12"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <span className="text-[0.78rem] tracking-[0.14em] text-bone/85 tabular-nums transition-colors group-hover:text-gold-bright">
                {site.phoneDisplay}
              </span>
            </a>
          </div>

          <div className="mt-6 hidden items-center gap-3 lg:flex [@media(min-height:820px)]:mt-8">
            <motion.span
              aria-hidden="true"
              animate={
                reduced ? undefined : { scaleY: [0.4, 1, 0.4], opacity: [0.3, 0.9, 0.3] }
              }
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              className="h-8 w-px origin-top bg-[linear-gradient(180deg,var(--gold),transparent)]"
            />
            <span className="text-[0.5rem] uppercase tracking-[0.4em] text-ash">
              Scroll to explore
            </span>
            <ArrowDown className="h-3 w-3 text-gold-bright" strokeWidth={1.4} aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="relative z-10 overflow-hidden border-t border-line-soft bg-ink/60 py-4 backdrop-blur-sm">
        <div className="mask-fade-r flex w-max animate-marquee items-center">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center" aria-hidden={copy === 1}>
              {strip.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="flex items-center whitespace-nowrap text-[0.6rem] uppercase tracking-[0.34em] text-ash"
                >
                  <span className="px-6">{item}</span>
                  <span className="text-gold-bright">◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
