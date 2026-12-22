import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/site/MobileActionBar";
import { WhatsAppIcon } from "@/components/icons";
import { BilingualHeading } from "@/components/site/BilingualHeading";
import { branches, site, waLink } from "@/lib/site";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-on-gold"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main" className="pb-20 lg:pb-0">
        {children}
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}

export function Breadcrumbs({
  items,
}: {
  items: { name: string; path: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.8125rem] tracking-[0.06em] text-ash">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-2">
              {isLast ? (
                <span aria-current="page" className="text-bone/70">
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.path}
                  className="transition-colors hover:text-gold-bright"
                >
                  {item.name}
                </Link>
              )}
              {!isLast && (
                <span aria-hidden="true" className="text-gold-bright">
                  /
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function PageHero({
  eyebrow,
  h1,
  intro,
  crumbs,
  note,
  children,
  directions,
  branchSlug,
}: {
  eyebrow: string;
  h1: string;
  intro: string[];
  crumbs: { name: string; path: string }[];
  note?: string;
  children?: ReactNode;
  directions?: string;
  branchSlug?: string;
}) {
  return (
    <section className="grain relative isolate overflow-hidden bg-ink pb-14 pt-28 sm:pb-20 sm:pt-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_78%_18%,rgba(216,178,100,0.12),transparent_70%)]" />
      <div className="pointer-events-none absolute -left-32 top-24 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(216,178,100,0.07),transparent_70%)] blur-2xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Breadcrumbs items={crumbs} />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <p className="eyebrow">{eyebrow}</p>
            <BilingualHeading as="h1" className="mt-5 font-display text-bone">
              {h1}
            </BilingualHeading>
          </div>
        </div>

        <div className="mt-7 max-w-3xl space-y-4">
          {intro.map((paragraph) => (
            <p
              key={paragraph.slice(0, 32)}
              className="max-w-2xl text-[1.0625rem] leading-[1.75] text-ash sm:text-[1.1875rem]"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={site.phoneHref}
            data-track="call"
            data-branch={branchSlug}
            className="group inline-flex items-center gap-2.5 rounded-full bg-[linear-gradient(135deg,#f9edd2,#e0bd76_38%,#c79b45_68%,#8f6a24)] px-6 py-3.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-on-gold shadow-[0_20px_45px_-20px_rgba(216,178,100,0.75)] transition-all duration-500 hover:brightness-[1.06]"
          >
            <Phone className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
            {site.phoneDisplay}
          </a>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            data-track="whatsapp"
            data-branch={branchSlug}
            className="glass glass-edge glass-gold inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-[0.68rem] uppercase tracking-[0.2em] text-bone transition-all duration-500 hover:text-gold-bright"
          >
            <WhatsAppIcon className="h-3.5 w-3.5 text-gold" />
            WhatsApp
          </a>
          {directions && (
            <a
              href={directions}
              target="_blank"
              rel="noopener noreferrer"
              data-track="directions"
              data-branch={branchSlug}
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3.5 text-[0.66rem] uppercase tracking-[0.18em] text-bone/80 transition-colors hover:border-gold/45 hover:text-gold-bright"
            >
              <MapPin className="h-3.5 w-3.5 text-gold" strokeWidth={1.6} aria-hidden="true" />
              Get directions
            </a>
          )}
        </div>

        {note && (
          <p className="mt-5 text-[0.9375rem] leading-relaxed tracking-[0.01em] text-ash">
            {note}
          </p>
        )}

        {children}
      </div>
    </section>
  );
}

export function Section({
  id,
  eyebrow,
  title,
  children,
  className = "",
  tone = "page",
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  children: ReactNode;
  className?: string;
  tone?: "page" | "soft";
}) {
  return (
    <section
      id={id}
      className={`relative overflow-hidden ${
        tone === "soft" ? "bg-obsidian/40" : ""
      } py-14 sm:py-20 ${className}`}
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {(eyebrow || title) && (
          <div className="max-w-3xl">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            {title && (
              <BilingualHeading as="h2" className="mt-4 font-display text-bone">
                {title}
              </BilingualHeading>
            )}
          </div>
        )}
        <div className={eyebrow || title ? "mt-8" : ""}>{children}</div>
      </div>
    </section>
  );
}

export function CtaBand({
  title = "Sell your gold at today's rate",
  copy = "Walk into any of our five Hyderabad branches with your gold and a photo ID. Free valuation, no appointment, and you decide only after you hear the price.",
  branchSlug,
}: {
  title?: string;
  copy?: string;
  branchSlug?: string;
}) {
  const branch =
    branches.find((entry) => entry.slug === branchSlug) ?? branches[0];

  return (
    <section className="relative overflow-hidden py-14 sm:py-20">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[22rem] bg-[radial-gradient(60%_100%_at_50%_100%,rgba(216,178,100,0.12),transparent_72%)]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="glass glass-edge glass-gold overflow-hidden rounded-[1.6rem] p-7 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="eyebrow">Next step</p>
              <BilingualHeading as="h2" className="mt-4 font-display text-bone">
                {title}
              </BilingualHeading>
              <p className="mt-4 max-w-xl text-[0.92rem] leading-[1.85] text-ash">
                {copy}
              </p>
              <p className="mt-5 text-[0.9375rem] leading-relaxed tracking-[0.01em] text-ash">
                {branch.fullName} · {branch.streetAddress} · {branch.pincode}
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-5">
              <a
                href={site.phoneHref}
                data-track="call"
                data-branch={branch.slug}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[linear-gradient(135deg,#f9edd2,#e0bd76_38%,#c79b45_68%,#8f6a24)] px-6 py-3.5 text-[0.66rem] font-semibold uppercase tracking-[0.1em] text-on-gold transition-all duration-500 hover:brightness-[1.06]"
              >
                <Phone className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                Call {site.phoneDisplay}
              </a>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                data-track="whatsapp"
                data-branch={branch.slug}
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-line px-6 py-3.5 text-[0.66rem] uppercase tracking-[0.2em] text-bone/85 transition-colors hover:border-gold/45 hover:text-gold-bright"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 text-gold" />
                Send the details on WhatsApp
              </a>
              <a
                href={branch.directions}
                target="_blank"
                rel="noopener noreferrer"
                data-track="directions"
                data-branch={branch.slug}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-6 py-3.5 text-[0.66rem] uppercase tracking-[0.18em] text-bone/70 transition-colors hover:border-gold/45 hover:text-gold-bright"
              >
                <MapPin className="h-3.5 w-3.5 text-gold" strokeWidth={1.6} aria-hidden="true" />
                Directions to {branch.name}
              </a>
              <Link
                href="/locations"
                className="mt-1 text-center text-[0.62rem] uppercase tracking-[0.18em] text-ash underline-offset-4 hover:text-gold-bright hover:underline"
              >
                See all five branches <ArrowUpRight className="inline h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
