import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { BilingualHeading } from "@/components/site/BilingualHeading";
import { site } from "@/lib/site";

// Next.js adds the single <meta name="robots" content="noindex"> tag to 404
// responses (follow is the default when it is not stated). Do not add another
// robots tag here: the page must carry exactly one directive.
export const metadata: Metadata = {
  title: "Page not found | AK Gold Company",
  description:
    "The page you requested could not be found. Use the links to find gold and silver buying information in Hyderabad.",
};

export default function NotFound() {
  return (
    <PageShell>
      <section className="grain relative isolate overflow-hidden bg-ink pb-16 pt-32 sm:pb-24 sm:pt-40">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_70%_20%,rgba(216,178,100,0.1),transparent_70%)]" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <p className="eyebrow">404 · Page not found</p>
          <BilingualHeading
            as="h1"
            className="mt-5 max-w-3xl font-display text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.05] text-bone"
          >
            That page has moved or never existed.
          </BilingualHeading>
          <p className="mt-5 max-w-xl text-[0.95rem] leading-[1.85] text-ash">
            The gold pages below cover everything a seller in Hyderabad needs.
            If you followed a link from somewhere else and expected something
            specific, call {site.phoneDisplay} and we will point you to it.
          </p>

          <ul className="mt-9 grid max-w-3xl gap-3 sm:grid-cols-2">
            {[
              { href: "/sell-gold-hyderabad", label: "Sell gold in Hyderabad" },
              { href: "/old-gold-buyers-hyderabad", label: "Old gold buyers" },
              { href: "/broken-gold-buyers-hyderabad", label: "Broken gold buyers" },
              { href: "/gold-rate-today-hyderabad", label: "Gold rate today" },
              { href: "/locations", label: "Our five branches" },
              { href: "/faq", label: "Selling questions" },
            ].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-line-soft bg-veil-soft p-4 text-[0.88rem] text-bone/85 transition-colors hover:border-gold/40 hover:text-gold-bright"
                >
                  {link.label}
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-ash" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
