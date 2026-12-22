import Link from "next/link";
import { ArrowUpRight, MapPin, Navigation, Phone } from "lucide-react";
import { branches, site } from "@/lib/site";
import { BilingualHeading } from "@/components/site/BilingualHeading";

export function BranchCards({ compact = false }: { compact?: boolean }) {
  return (
    <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 xl:gap-5">
      {branches.map((branch) => (
        <li key={branch.slug} className="h-full">
          <article
            data-branch={branch.slug}
            className="glass glass-gold group flex h-full flex-col overflow-hidden rounded-[1.4rem] p-6 transition-all duration-700 hover:-translate-y-1 hover:border-gold/45"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <BilingualHeading
                  as="h3"
                  className="font-display text-[1.35rem] leading-tight text-bone"
                >
                  <Link
                    href={`/locations/${branch.slug}`}
                    className="transition-colors hover:text-gold-bright"
                  >
                    {branch.name}
                  </Link>
                </BilingualHeading>
                <p className="mt-1 text-[0.56rem] uppercase tracking-[0.22em] text-gold-bright">
                  {branch.badge}
                </p>
              </div>
              <span className="font-display text-[0.75rem] tracking-[0.2em] text-gold-bright tabular-nums">
                {branch.index}
              </span>
            </div>

            <address className="mt-4 flex-1 not-italic text-[0.85rem] leading-[1.75] text-ash">
              {branch.streetAddress}
              <span className="mt-1 block text-ash">
                {branch.locality}, {branch.region} {branch.pincode}
              </span>
            </address>

            {!compact && (
              <p className="mt-3 text-[0.78rem] leading-relaxed text-ash">
                Serves {branch.areas.slice(0, 4).join(", ")}.
              </p>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line-soft pt-4">
              <a
                href={branch.phoneHref}
                data-track="call"
                className="inline-flex items-center gap-1.5 text-[0.72rem] text-bone/80 tabular-nums transition-colors hover:text-gold-bright"
              >
                <Phone className="h-3 w-3 text-gold-bright" strokeWidth={1.6} aria-hidden="true" />
                {site.phoneDisplay}
              </a>
              <a
                href={branch.directions}
                target="_blank"
                rel="noopener noreferrer"
                data-track="directions"
                className="inline-flex items-center gap-1.5 text-[0.58rem] uppercase tracking-[0.16em] text-ash transition-colors hover:text-gold-bright"
              >
                <Navigation className="h-3 w-3 text-gold-bright" strokeWidth={1.5} aria-hidden="true" />
                Directions
              </a>
              <Link
                href={`/locations/${branch.slug}`}
                aria-label={`${branch.name} branch details`}
                className="ml-auto inline-flex h-8 w-8 items-center justify-center rounded-full border border-line text-bone/60 transition-all duration-500 hover:border-gold/50 hover:text-gold-bright"
              >
                <ArrowUpRight className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
              </Link>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}

export function BranchList() {
  return (
    <ul className="divide-y divide-line-soft border-y border-line-soft">
      {branches.map((branch) => (
        <li key={branch.slug} data-branch={branch.slug}>
          <Link
            href={`/locations/${branch.slug}`}
            className="group flex items-start justify-between gap-5 py-5 transition-colors"
          >
            <span>
              <span className="flex items-center gap-2">
                <MapPin className="h-3 w-3 text-gold" strokeWidth={1.6} aria-hidden="true" />
                <span className="text-[0.9rem] text-bone transition-colors group-hover:text-gold-bright">
                  {branch.name}
                </span>
              </span>
              <span className="mt-1.5 block text-[0.78rem] leading-relaxed text-ash">
                {branch.streetAddress} · {branch.pincode}
              </span>
            </span>
            <ArrowUpRight
              className="mt-1 h-3.5 w-3.5 shrink-0 text-ash transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
              aria-hidden="true"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
