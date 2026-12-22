import Link from "next/link";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { Logo } from "@/components/Logo";
import { branches, navLinks, servicePages, site, waLink } from "@/lib/site";
import { BilingualHeading } from "@/components/site/BilingualHeading";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line-soft bg-ink pt-16">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,var(--line-strong),transparent)]" />
      <div className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(216,178,100,0.08),transparent_70%)] blur-2xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 pb-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Logo variant="full" className="h-16" />
            <p className="mt-6 max-w-xs text-[0.84rem] leading-[1.8] text-ash">
              Gold and silver buyers in Hyderabad. We buy old, broken and
              pledged gold and old silver at five branches and by doorstep
              service, with the weight, purity and price shown to you before
              you decide.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <a
                href={site.phoneHref}
                data-track="call"
                data-cursor="link"
                className="inline-flex items-center gap-2.5 text-[0.8rem] text-bone/80 tabular-nums transition-colors hover:text-gold-bright"
              >
                <Phone className="h-3.5 w-3.5 text-gold-bright" strokeWidth={1.5} aria-hidden="true" />
                {site.phoneDisplay}
              </a>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                data-track="whatsapp"
                data-cursor="link"
                className="inline-flex items-center gap-2.5 text-[0.78rem] text-bone/75 transition-colors hover:text-gold-bright"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 text-gold-bright" />
                WhatsApp us
              </a>
              <a
                href={`mailto:${site.email}`}
                data-cursor="link"
                className="inline-flex items-center gap-2.5 text-[0.78rem] break-all text-bone/75 transition-colors hover:text-gold-bright"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-gold-bright" strokeWidth={1.5} aria-hidden="true" />
                {site.email}
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <BilingualHeading
              as="h2"
              className="text-[0.55rem] uppercase tracking-[0.28em] text-gold-bright"
            >
              Explore
            </BilingualHeading>
            <ul className="mt-5 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    data-cursor="link"
                    className="text-[0.82rem] text-ash transition-colors hover:text-bone"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/blog"
                  data-cursor="link"
                  className="text-[0.82rem] text-ash transition-colors hover:text-bone"
                >
                  Gold selling guides
                </Link>
              </li>
              <li>
                <Link
                  href="/gold-buyers-in-hyderabad"
                  data-cursor="link"
                  className="text-[0.82rem] text-ash transition-colors hover:text-bone"
                >
                  Compare gold buyers in Hyderabad
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <BilingualHeading
              as="h2"
              className="text-[0.55rem] uppercase tracking-[0.28em] text-gold-bright"
            >
              What we buy
            </BilingualHeading>
            <ul className="mt-5 space-y-2.5">
              {servicePages.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    data-cursor="link"
                    className="text-[0.82rem] text-ash transition-colors hover:text-bone"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <BilingualHeading
              as="h2"
              className="text-[0.55rem] uppercase tracking-[0.28em] text-gold-bright"
            >
              Branches
            </BilingualHeading>
            <ul className="mt-5 space-y-3">
              {branches.map((branch) => (
                <li key={branch.slug}>
                  <Link
                    href={`/locations/${branch.slug}`}
                    data-cursor="link"
                    className="group block text-[0.82rem] leading-relaxed text-ash transition-colors hover:text-bone"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-2.5 w-2.5 text-gold-bright" strokeWidth={1.6} aria-hidden="true" />
                      {branch.name}
                    </span>
                    <span className="mt-0.5 block pl-4 text-[0.68rem] text-ash">
                      {branch.pincode} · {branch.badge}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative overflow-hidden border-t border-line-soft py-8">
          {/* Drawn as a clipped gradient rather than a fill colour: it keeps the
              watermark look while staying out of the text-contrast contract,
              because the glyphs themselves are transparent. */}
          <p
            aria-hidden="true"
            className="pointer-events-none select-none truncate bg-clip-text font-display text-[clamp(2.4rem,9vw,8rem)] leading-none tracking-[-0.02em] text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(180deg, color-mix(in oklab, var(--text-primary) 7%, transparent), color-mix(in oklab, var(--text-primary) 1%, transparent))",
            }}
          >
            AK Gold Company
          </p>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-line-soft py-6 sm:flex-row sm:items-center">
          <p className="text-[0.62rem] tracking-[0.1em] text-ash">
            © 2026 AK Gold Company. All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <span className="text-[0.55rem] uppercase tracking-[0.24em] text-ash">
              Gold & Silver Buyers · Hyderabad, Telangana
            </span>
            <Link
              href="/contact"
              className="text-[0.55rem] uppercase tracking-[0.24em] text-ash transition-colors hover:text-gold-bright"
            >
              Contact
            </Link>
            <Link
              href="/privacy"
              className="text-[0.55rem] uppercase tracking-[0.24em] text-ash transition-colors hover:text-gold-bright"
            >
              Privacy
            </Link>
            <a
              href="#main"
              aria-label="Back to top"
              data-cursor="link"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line text-ash transition-all duration-500 hover:border-gold/40 hover:text-gold-bright"
            >
              <ArrowUp className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
