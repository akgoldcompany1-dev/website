"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { CtaLink, GoldRule, Reveal, SectionHead } from "@/components/ui";
import { site } from "@/lib/site";

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);

  return (
    <section id="about" className="section-shell relative overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute -left-40 top-1/4 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(216,178,100,0.08),transparent_68%)] blur-2xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <div
                ref={ref}
                className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] border border-line bg-charcoal"
              >
                <motion.div
                  style={reduced ? undefined : { y, scale }}
                  className="absolute inset-[-8%]"
                >
                  <Image
                    src="/images/gold-bars.jpg"
                    alt="Cast gold bullion bars under warm studio light"
                    fill
                    sizes="(min-width: 1024px) 34vw, 90vw"
                    loading="lazy"
                    className="object-cover"
                  />
                </motion.div>
                <div className="image-fade absolute inset-0" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <p className="text-[0.55rem] uppercase leading-relaxed tracking-[0.32em] text-[#f2ece0]/75">
                    Gold buying
                    <br />
                    Gold dealing
                  </p>
                  <span className="font-display text-[0.7rem] uppercase tracking-[0.3em] text-[#f0d69b]/85">
                    Telangana
                  </span>
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-[1.6rem] ring-1 ring-inset ring-line-soft" />
              </div>
            </Reveal>

            <Reveal delay={0.14} className="relative z-10 -mt-16 ml-auto w-[62%] sm:-mt-20">
              <div className="relative aspect-square overflow-hidden rounded-[1.2rem] border border-line-strong bg-charcoal shadow-float">
                <Image
                  src="/images/gold-chain.jpg"
                  alt="Fine gold chain resting beside a jeweller's loupe"
                  fill
                  sizes="(min-width: 1024px) 20vw, 55vw"
                  loading="lazy"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <SectionHead
              index="01"
              eyebrow="About AK Gold"
              te="బంగారంపై నిర్మించిన నమ్మకం."
              title={
                <>
                  Trust built
                  <br />
                  on <span className="text-gold-gradient">gold.</span>
                </>
              }
            />

            <Reveal delay={0.1}>
              <div className="mt-8 grid gap-6 sm:grid-cols-[1fr_auto]">
                <p className="max-w-xl text-[0.95rem] leading-[1.9] text-ash">
                  AK Gold Company is dedicated to providing a professional and
                  transparent gold-selling experience. We focus on fair gold
                  valuation, competitive rates and reliable customer service.
                </p>
                <span
                  aria-hidden="true"
                  className="hidden select-none font-display text-[3.4rem] leading-none text-gold/20 sm:block"
                >
                  &ldquo;
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <figure className="mt-10 border-l border-gold/30 pl-6">
                <blockquote className="font-display text-[clamp(1.15rem,2vw,1.6rem)] leading-[1.4] text-bone/90">
                  Fair valuation, competitive rates and a service you can rely on
                  — that is the standard we hold ourselves to.
                </blockquote>
                <figcaption className="mt-4 text-[0.55rem] uppercase tracking-[0.34em] text-ash">
                  The AK Gold promise
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={0.2}>
              <GoldRule className="mt-10" />
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                <CtaLink href={site.phoneHref} variant="glass">
                  Talk to our team
                </CtaLink>
                <a
                  href="#services"
                  data-cursor="link"
                  className="group inline-flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.24em] text-bone/70 transition-colors hover:text-gold-bright"
                >
                  Explore our services
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
