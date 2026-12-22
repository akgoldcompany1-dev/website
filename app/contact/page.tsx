import type { Metadata } from "next";
import { Mail, MapPin, Navigation, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { WhatsAppIcon } from "@/components/icons";
import { CtaBand, PageHero, PageShell, Section } from "@/components/site/PageShell";
import { JsonLd } from "@/components/site/JsonLd";
import { breadcrumbNode, graph, pageMetadata, webPageNode } from "@/lib/seo";
import { branches, site, waLink } from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
];

export const metadata: Metadata = pageMetadata({
  title: "Contact AK Gold — 5 Gold Buying Branches in Hyderabad",
  description:
    "Call +91 63008 69381 or visit any of our five branches — Kukatpally, Chanda Nagar, Chinthal, Beeramguda and Punjagutta. Free valuation, no appointment needed.",
  path: "/contact",
  keywords: ["gold buyers hyderabad contact", "gold buyers near me"],
});

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Contact · Hyderabad"
        h1="Contact AK Gold Company"
        intro={[
          "Call, message on WhatsApp, or walk into any of our five branches. We will tell you the per-gram rate for your gold before you travel, and explain the valuation before you decide anything.",
          "For pledged gold, ask for the branch you plan to visit and bring the pledge documents with you — the lender has to confirm the closure amount before we can work out the numbers.",
        ]}
        crumbs={crumbs}
        note={site.hoursNote}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="space-y-3">
              <a
                href={site.phoneHref}
                data-track="call"
                className="glass glass-edge group flex items-center gap-4 rounded-2xl p-4 transition-all duration-500 hover:border-gold/40"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-gold/[0.07] text-gold-bright">
                  <Phone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[0.52rem] uppercase tracking-[0.24em] text-ash">
                    Call us
                  </span>
                  <span className="mt-1 block text-[0.9rem] text-bone tabular-nums">
                    {site.phoneDisplay}
                  </span>
                </span>
              </a>

              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                data-track="whatsapp"
                className="glass glass-edge group flex items-center gap-4 rounded-2xl p-4 transition-all duration-500 hover:border-gold/40"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-gold/[0.07] text-gold-bright">
                  <WhatsAppIcon className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-[0.52rem] uppercase tracking-[0.24em] text-ash">
                    WhatsApp
                  </span>
                  <span className="mt-1 block text-[0.86rem] text-bone">
                    Send a photo and the weight
                  </span>
                </span>
              </a>

              <a
                href={`mailto:${site.email}`}
                className="glass glass-edge group flex items-center gap-4 rounded-2xl p-4 transition-all duration-500 hover:border-gold/40"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-gold/[0.07] text-gold-bright">
                  <Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[0.52rem] uppercase tracking-[0.24em] text-ash">
                    Email
                  </span>
                  <span className="mt-1 block break-all text-[0.86rem] text-bone">
                    {site.email}
                  </span>
                </span>
              </a>
            </div>

            <div className="mt-6 rounded-2xl border border-line-soft bg-veil-soft p-5">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-3.5 w-3.5 text-gold" strokeWidth={1.6} aria-hidden="true" />
                <p className="text-[0.55rem] uppercase tracking-[0.26em] text-ash">
                  Our five branches
                </p>
              </div>
              <ul className="mt-4 space-y-4">
                {branches.map((branch) => (
                  <li
                    key={branch.slug}
                    data-branch={branch.slug}
                    className="border-b border-line-soft pb-4 last:border-0 last:pb-0"
                  >
                    <p className="text-[0.85rem] text-bone/90">{branch.fullName}</p>
                    <address className="mt-1 not-italic text-[0.75rem] leading-relaxed text-ash">
                      {branch.streetAddress}, {branch.locality} {branch.pincode}
                    </address>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
                      <a
                        href={branch.phoneHref}
                        data-track="call"
                        className="text-[0.72rem] text-bone/75 tabular-nums transition-colors hover:text-gold-bright"
                      >
                        {site.phoneDisplay}
                      </a>
                      <a
                        href={branch.directions}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-track="directions"
                        className="inline-flex items-center gap-1 text-[0.62rem] uppercase tracking-[0.14em] text-ash transition-colors hover:text-gold-bright"
                      >
                        <Navigation className="h-2.5 w-2.5 text-gold-bright" strokeWidth={1.6} aria-hidden="true" />
                        Directions
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
            <p className="mt-5 text-[0.72rem] leading-relaxed text-ash">
              The form prepares a WhatsApp message with your details. Nothing is
              stored on this website, and no enquiry is shared with a third
              party.
            </p>
          </div>
        </div>
      </Section>

      <CtaBand />
      <JsonLd
        data={graph([
          webPageNode({
            path: "/contact",
            title: "Contact AK Gold — 5 Gold Buying Branches in Hyderabad",
            description:
              "Phone, WhatsApp, email and branch addresses for AK Gold Company in Hyderabad.",
          }),
          breadcrumbNode(crumbs),
        ])}
      />
    </PageShell>
  );
}
