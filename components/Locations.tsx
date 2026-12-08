import Link from "next/link";
import { ArrowUpRight, MapPin, Navigation, Phone } from "lucide-react";
import { Reveal, SectionHead } from "@/components/ui";
import { BilingualHeading } from "@/components/site/BilingualHeading";
import { branches, site } from "@/lib/site";

export function Locations() {
  return (
    <section id="locations" className="section-shell relative overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(60%_50%_at_80%_40%,rgba(216,178,100,0.07),transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead
            index="05"
            eyebrow="Our Locations"
            te="ఐదు శాఖలు, ఒకే ప్రమాణం."
            title={
              <>
                Five branches,
                <br />
                one <span className="text-gold-gradient">standard.</span>
              </>
            }
          />
          <Reveal delay={0.1}>
            <p className="max-w-sm text-[0.9rem] leading-[1.85] text-ash lg:pb-2">
              Kukatpally, Chanda Nagar, Chinthal, Beeramguda and Punjagutta.
              Directions open directly in Google Maps, and each branch page has
              the landmark, pincode and the areas it serves.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3 xl:gap-5">
          {branches.map((branch, i) => (
            <Reveal key={branch.slug} delay={i * 0.06} className="h-full">
              <article className="group glass glass-gold relative flex h-full flex-col overflow-hidden rounded-[1.5rem] p-6 transition-all duration-700 hover:-translate-y-1.5 hover:border-gold/45 sm:p-7">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 top-0 h-px bg-[linear-gradient(90deg,transparent,var(--line-strong),transparent)] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                />

                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border border-line bg-veil px-3 py-1.5 text-[0.52rem] uppercase tracking-[0.2em] text-bone/70">
                    <MapPin className="h-2.5 w-2.5 text-gold" strokeWidth={1.6} aria-hidden="true" />
                    {branch.category}
                  </span>
                  <span className="font-display text-[0.78rem] tracking-[0.2em] text-gold-bright tabular-nums">
                    {branch.index}
                  </span>
                </div>

                <BilingualHeading
                  as="h3"
                  className="mt-6 font-display text-[1.5rem] leading-tight text-bone"
                >
                  <Link href={`/locations/${branch.slug}`} className="transition-colors hover:text-gold-bright">
                    {branch.name}
                  </Link>
                </BilingualHeading>
                <p className="mt-1 text-[0.58rem] uppercase tracking-[0.24em] text-gold-bright">
                  {branch.badge}
                </p>

                <div className="mt-5 flex-1">
                  <address className="not-italic text-[0.86rem] leading-[1.75] text-ash">
                    {branch.streetAddress}
                  </address>
                  <p className="mt-1 text-[0.86rem] text-ash">
                    {branch.locality}, {branch.region} {branch.pincode}
                  </p>

                  <p className="mt-4 text-[0.72rem] leading-relaxed text-ash">
                    Serves {branch.areas.slice(0, 4).join(" · ")}
                  </p>

                  <a
                    href={branch.phoneHref}
                    data-track="call"
                    className="mt-4 inline-flex items-center gap-2 text-[0.78rem] tracking-[0.1em] text-bone/80 tabular-nums transition-colors hover:text-gold-bright"
                  >
                    <Phone className="h-3 w-3 text-gold-bright" strokeWidth={1.6} aria-hidden="true" />
                    {site.phoneDisplay}
                  </a>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-line-soft pt-4">
                  <a
                    href={branch.directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track="directions"
                    className="group/link inline-flex flex-1 items-center justify-between gap-2 text-[0.58rem] uppercase tracking-[0.2em] text-bone/70 transition-colors hover:text-gold-bright"
                  >
                    Get directions
                    <Navigation
                      className="h-3 w-3 transition-transform duration-500 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </a>
                  <Link
                    href={`/locations/${branch.slug}`}
                    aria-label={`${branch.name} branch details`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line text-bone/60 transition-all duration-500 hover:border-gold/50 hover:text-gold-bright"
                  >
                    <ArrowUpRight className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}

          <Reveal delay={0.3} className="h-full">
            <article className="flex h-full flex-col justify-between rounded-[1.5rem] border border-line-soft bg-veil-soft p-6 sm:p-7">
              <div>
                <BilingualHeading
                  as="h3"
                  className="font-display text-[1.35rem] leading-tight text-bone"
                >
                  Not sure which branch is closest?
                </BilingualHeading>
                <p className="mt-3 text-[0.86rem] leading-[1.8] text-ash">
                  Tell us your area on WhatsApp and we will point you to the
                  nearest counter, along with today&apos;s per-gram rate.
                </p>
              </div>
              <Link
                href="/locations"
                className="mt-6 inline-flex items-center gap-2 text-[0.6rem] uppercase tracking-[0.2em] text-gold-bright transition-colors hover:text-gold-bright"
              >
                Compare all five branches
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </article>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <p className="mt-8 text-[0.58rem] uppercase tracking-[0.22em] text-ash">
            Addresses as published by AK Gold Company · Hyderabad, Telangana ·
            Call to confirm today&apos;s timings
          </p>
        </Reveal>
      </div>
    </section>
  );
}
