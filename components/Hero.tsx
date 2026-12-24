"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Phone, Star } from "lucide-react";
import { CtaLink } from "@/components/ui";
import { BilingualHeading } from "@/components/site/BilingualHeading";
import { HeroCarousel } from "@/components/HeroCarousel";
import { site, waLink } from "@/lib/site";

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

  return (
    <section id="home" className="grain relative isolate overflow-hidden bg-ink">
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(55%_45%_at_74%_40%,rgba(216,178,100,0.09),transparent_70%)]" />


      <HeroCarousel
        variant="stage"
        className="absolute right-0 top-0 z-0 hidden h-full w-[62%] lg:flex"
      />

      {/* The wrapper spans the hero so the copy stays optically centred, but it
          must not swallow pointer events over the carousel's controls; only the
          copy column itself is interactive. */}
      <div className="pointer-events-none relative z-10 mx-auto flex min-h-[calc(100svh-3.25rem)] w-full max-w-7xl flex-col justify-center px-5 pb-6 pt-24 sm:px-8 lg:pb-7 lg:pt-24">
        <div className="pointer-events-auto relative max-w-[40rem]">
          <div className="flex items-center gap-3">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold/70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold-bright" />
            </span>
            <span className="eyebrow">Gold &amp; Silver Buyers in Hyderabad — Five Branches</span>
          </div>

          {/* The watermark is anchored to the heading itself, so it stays behind
              the headline on every screen size, not below it on phones. */}
          <div className="relative mt-5">
            <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 w-[150%] max-w-[56rem] -translate-x-1/2 -translate-y-1/2">
              <Image
                src="/brand/charminar.png"
                alt=""
                aria-hidden="true"
                width={1024}
                height={981}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 85vw, 56rem"
                className="charminar-watermark h-auto w-full object-contain opacity-[0.40] sm:opacity-[0.45] lg:opacity-[0.50]"
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <BilingualHeading
              as="h1"
              className="type-hero relative z-10 font-display text-bone break-words"
              te="హైదరాబాద్‌లో మీరు బంగారం అమ్మాలనుకుంటున్నారా?"
            >
              <span className="block">Gold Buyers in</span>
              <span className="block">Hyderabad.</span>
              <span className="text-gold-gradient block">Instant Cash.</span>
            </BilingualHeading>
          </div>

          <p className="relative z-10 mt-5 max-w-[32rem] text-[0.93rem] leading-[1.75] text-ash sm:text-[0.97rem]">
            Sell old, broken or pledged gold — or old silver — at any of our
            five Hyderabad branches. Free purity testing in front of you, a
            price based on today&apos;s market rate, and payment the same day.
          </p>

          <div className="relative z-10 mt-7 flex flex-wrap items-center gap-3">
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

          <div className="mt-8 lg:hidden">
            <HeroCarousel variant="inline" />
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
