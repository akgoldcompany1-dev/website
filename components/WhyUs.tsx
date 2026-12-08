"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui";
import { BilingualHeading } from "@/components/site/BilingualHeading";
import { advantages } from "@/lib/site";

export function WhyUs() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section id="why" className="section-shell relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-10 select-none font-display text-[26vw] leading-none tracking-[-0.04em] text-transparent opacity-[0.07]"
        style={{ WebkitTextStroke: "1px var(--gold)" }}
      >
        Trust
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <div className="flex items-center gap-4">
                  <span className="text-[0.6rem] tracking-[0.4em] text-gold-bright tabular-nums">
                    03
                  </span>
                  <span className="h-px w-10 bg-gradient-to-r from-gold/60 to-transparent" />
                  <span className="eyebrow">Why AK Gold</span>
                </div>
              </Reveal>

              <Reveal delay={0.06}>
                <BilingualHeading
                  as="h2"
                  className="mt-6 font-display uppercase text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.04] tracking-[-0.015em] text-bone"
                  te="మీ నమ్మకమే మా అత్యంత విలువైన ఆస్తి."
                >
                  Your trust is our
                  <br className="hidden sm:block" /> most valuable{" "}
                  <span className="text-gold-gradient">asset.</span>
                </BilingualHeading>
              </Reveal>

              <Reveal delay={0.12}>
                <p className="mt-6 max-w-md text-[0.94rem] leading-[1.85] text-ash">
                  Gold carries memory, and selling it deserves care. From the first
                  weight to the final payment, AK Gold Company keeps the process
                  legible, respectful and calm.
                </p>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="mt-9 flex items-center gap-4 rounded-2xl border border-line-soft bg-veil-soft p-4">
                  <span className="font-display text-[1.6rem] leading-none text-gold-gradient">
                    ◆
                  </span>
                  <p className="text-[0.62rem] uppercase leading-relaxed tracking-[0.24em] text-ash">
                    Fair valuation
                    <br />
                    Every time
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ul className="flex flex-col">
              {advantages.map((item, index) => {
                const open = active === index;
                return (
                  <li key={item.title} className="border-t border-line-soft last:border-b">
                    <Reveal delay={index * 0.05}>
                      <button
                        type="button"
                        onClick={() => setActive(open ? null : index)}
                        onMouseEnter={() => setActive(index)}
                        aria-expanded={open}
                        data-cursor="link"
                        className="group flex w-full items-start gap-5 py-6 text-left transition-colors sm:gap-7 sm:py-7"
                      >
                        <span
                          className={`mt-1 w-7 shrink-0 font-display text-[0.82rem] tracking-[0.16em] tabular-nums transition-colors duration-500 ${
                            open ? "text-gold-bright" : "text-ash"
                          }`}
                        >
                          0{index + 1}
                        </span>

                        <span className="flex-1">
                          <span className="flex items-center justify-between gap-4">
                            <span
                              className={`font-display text-[clamp(1.25rem,2.2vw,1.75rem)] leading-tight transition-colors duration-500 ${
                                open ? "text-bone" : "text-bone/65 group-hover:text-bone"
                              }`}
                            >
                              {item.title}
                            </span>
                            <span
                              aria-hidden="true"
                              className={`h-px shrink-0 bg-gold/60 transition-all duration-700 ${
                                open ? "w-10" : "w-4 opacity-40"
                              }`}
                            />
                          </span>
                          <span
                            className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                              open
                                ? "mt-3 grid-rows-[1fr] opacity-100"
                                : "grid-rows-[0fr] opacity-0"
                            }`}
                          >
                            <span className="overflow-hidden">
                              <span className="block max-w-lg text-[0.89rem] leading-[1.8] text-ash">
                                {item.copy}
                              </span>
                            </span>
                          </span>
                        </span>
                      </button>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
