"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, BadgeCheck } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Reveal, SectionHead, Stars } from "@/components/ui";
import { reviews } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Reviews() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [direction, setDirection] = useState(1);
  const reduced = useReducedMotion();

  const go = useCallback((next: number) => {
    setDirection(next > index || (index === reviews.length - 1 && next === 0) ? 1 : -1);
    setIndex((next + reviews.length) % reviews.length);
  }, [index]);

  useEffect(() => {
    if (paused || reduced) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % reviews.length);
      setDirection(1);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [paused, reduced]);

  const review = reviews[index];

  return (
    <section
      id="reviews"
      className="section-shell relative overflow-hidden bg-obsidian/40 py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(216,178,100,0.1),transparent_70%)] blur-2xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <SectionHead
              index="04"
              eyebrow="Customer Reviews"
              te="మా కస్టమర్లు ఏమి చెబుతున్నారు."
              title={
                <>
                  What our
                  <br />
                  customers <span className="text-gold-gradient">say.</span>
                </>
              }
              copy="Ratings taken from our listed Google business profiles across Telangana."
            />

            <Reveal delay={0.14}>
              <div className="mt-9 flex items-center gap-4 rounded-2xl border border-line-soft bg-veil-soft px-4 py-3.5">
                <Stars rating={4.9} size={13} />
                <div className="h-6 w-px bg-line" />
                <p className="text-[0.6rem] uppercase leading-relaxed tracking-[0.2em] text-ash">
                  4.9 – 5.0 on Google
                  <br />
                  <span className="text-ash">110 + 90 + 7 reviews</span>
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-6 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => go(index - 1)}
                  aria-label="Previous review"
                  className="glass inline-flex h-11 w-11 items-center justify-center rounded-full text-bone/80 transition-all duration-500 hover:border-gold/40 hover:text-gold-bright"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.4} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => go(index + 1)}
                  aria-label="Next review"
                  className="glass inline-flex h-11 w-11 items-center justify-center rounded-full text-bone/80 transition-all duration-500 hover:border-gold/40 hover:text-gold-bright"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.4} aria-hidden="true" />
                </button>
                <span className="ml-3 font-display text-[0.78rem] tracking-[0.26em] text-ash tabular-nums">
                  0{index + 1} / 0{reviews.length}
                </span>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
              aria-live="polite"
              className="relative"
            >
              <div className="glass glass-edge glass-gold relative min-h-[22rem] overflow-hidden rounded-[1.6rem] p-7 sm:min-h-[20rem] sm:p-10">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-8 -top-10 select-none font-display text-[12rem] leading-none text-gold/[0.07]"
                >
                  &rdquo;
                </span>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={review.id}
                    initial={reduced ? { opacity: 0 } : { opacity: 0, x: direction * 32 }}
                    animate={reduced ? { opacity: 1 } : { opacity: 1, x: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, x: direction * -32 }}
                    transition={{ duration: 0.55, ease: EASE }}
                    className="relative flex h-full flex-col"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <Stars rating={review.rating} size={14} />
                        <span className="text-[0.72rem] tracking-[0.1em] text-bone/80 tabular-nums">
                          {review.rating.toFixed(1)}
                          <span className="text-ash"> / 5</span>
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-veil px-3 py-1.5 text-[0.55rem] uppercase tracking-[0.24em] text-gold-bright">
                        <BadgeCheck className="h-3 w-3" strokeWidth={1.4} aria-hidden="true" />
                        {review.category}
                      </span>
                    </div>

                    {review.kind === "quote" ? (
                      <blockquote className="mt-8 flex-1 font-display text-[clamp(1.35rem,2.6vw,2.05rem)] leading-[1.38] text-bone">
                        &ldquo;{review.quote}&rdquo;
                      </blockquote>
                    ) : (
                      <div className="mt-8 flex flex-1 flex-col justify-center">
                        <p className="font-display text-[clamp(3.6rem,7vw,5.4rem)] leading-none text-gold-gradient">
                          5.0
                        </p>
                        <p className="mt-4 max-w-sm text-[0.9rem] leading-[1.8] text-ash">
                          Rated five stars by every customer on this listing —{" "}
                          {review.count} Google reviews at our Hyderabad location.
                        </p>
                      </div>
                    )}

                    <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-line-soft pt-5">
                      <div>
                        <p className="text-[0.6rem] uppercase tracking-[0.28em] text-bone/75">
                          AK Gold Company
                        </p>
                        <p className="mt-1.5 text-[0.72rem] leading-relaxed text-ash">
                          {review.addressRef}
                          <span className="mx-2 text-gold-bright">·</span>
                          {review.count} reviews
                        </p>
                      </div>
                      {review.phone && (
                        <a
                          href="tel:+916300869381"
                          data-cursor="link"
                          className="text-[0.72rem] tracking-[0.12em] text-bone/70 tabular-nums transition-colors hover:text-gold-bright"
                        >
                          {review.phone}
                        </a>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-5 flex items-center gap-2" role="tablist" aria-label="Reviews">
                {reviews.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Review ${i + 1} of ${reviews.length}`}
                    onClick={() => go(i)}
                    className="group relative min-h-[36px] min-w-[32px] flex-1"
                  >
                    <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-line"/>
                    <span
                      className={`absolute inset-x-0 top-1/2 h-px -translate-y-1/2 transition-colors duration-500 ${
                        i === index ? "bg-gold" : "bg-transparent"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
