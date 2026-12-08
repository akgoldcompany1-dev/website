import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { WhatsAppIcon } from "@/components/icons";
import { Reveal, SectionHead } from "@/components/ui";
import { locations, site, waLink } from "@/lib/site";

export function Contact() {
  return (
    <section id="contact" className="section-shell relative overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[34rem] bg-[radial-gradient(60%_100%_at_50%_100%,rgba(216,178,100,0.12),transparent_72%)]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <SectionHead
              index="06"
              eyebrow="Contact"
              te="మీ బంగారం విలువను తెలుసుకుందాం."
              title={
                <>
                  Let&rsquo;s discover the value
                  <br className="hidden sm:block" /> of your{" "}
                  <span className="text-gold-gradient">gold.</span>
                </>
              }
              copy="Call, message on WhatsApp, or send an enquiry below. We will share the current gold rate and explain the evaluation before you decide anything."
            />

            <Reveal delay={0.12}>
              <div className="mt-9 grid gap-3 sm:grid-cols-2">
                <a
                  href={site.phoneHref}
                  data-cursor="link"
                  className="glass glass-edge group flex items-center gap-4 rounded-2xl p-4 transition-all duration-500 hover:border-gold/40"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-gold/[0.07] text-gold-bright">
                    <Phone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[0.52rem] uppercase tracking-[0.26em] text-ash">
                      Call us
                    </span>
                    <span className="mt-1 block text-[0.86rem] tracking-[0.1em] text-bone tabular-nums">
                      {site.phoneDisplay}
                    </span>
                  </span>
                </a>

                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  className="glass glass-edge group flex items-center gap-4 rounded-2xl p-4 transition-all duration-500 hover:border-gold/40"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-gold/[0.07] text-gold-bright">
                    <WhatsAppIcon className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-[0.52rem] uppercase tracking-[0.26em] text-ash">
                      WhatsApp
                    </span>
                    <span className="mt-1 block text-[0.86rem] text-bone">
                      Start a conversation
                    </span>
                  </span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-3 rounded-2xl border border-line-soft bg-veil-soft p-5">
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-3.5 w-3.5 text-gold" strokeWidth={1.6} aria-hidden="true" />
                  <p className="text-[0.55rem] uppercase tracking-[0.28em] text-ash">
                    Our locations
                  </p>
                </div>
                <ul className="mt-4 space-y-3">
                  {locations.map((location) => (
                    <li key={location.index}>
                      <a
                        href={location.directions}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="link"
                        className="group flex items-center justify-between gap-4 border-b border-line-soft pb-3 last:border-0 last:pb-0"
                      >
                        <span>
                          <span className="block text-[0.78rem] text-bone/85 transition-colors group-hover:text-gold-bright">
                            {location.address}
                          </span>
                          <span className="mt-0.5 block text-[0.66rem] text-ash">
                            {location.region}
                          </span>
                        </span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 text-ash transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[0.62rem] leading-relaxed text-ash">
                  Walk in or call ahead — timings are confirmed by phone.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.08}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
