import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CtaBand, PageHero, PageShell, Section } from "@/components/site/PageShell";
import { BilingualHeading } from "@/components/site/BilingualHeading";
import { JsonLd } from "@/components/site/JsonLd";
import { BranchCards } from "@/components/site/BranchCards";
import {
  breadcrumbNode,
  graph,
  pageMetadata,
  webPageNode,
} from "@/lib/seo";
import { serviceContent } from "@/lib/content/services";
import { site } from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
];

export const metadata: Metadata = pageMetadata({
  title: "Gold Buying Services in Hyderabad | Old & Broken Gold | AK Gold",
  description:
    "We buy old gold, broken jewellery, coins and ornaments across Hyderabad. Transparent purity testing, market-linked rates, and payment on the spot.",
  path: "/services",
  keywords: ["gold buying services hyderabad", "gold buyers hyderabad"],
});

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Services · Hyderabad"
        h1="Gold Buying Services in Hyderabad"
        intro={[
          "Gold and silver both arrive at an AK Gold counter, in almost every form a Hyderabad household keeps them: old jewellery, broken pieces, coins, full sets, silver utensils and pledged gold that needs the loan settled before it can be sold.",
          "Every service follows the same rule — you see the weight, the purity reading and the per-gram rate before you agree to anything. If the number does not suit you, you take the gold home.",
        ]}
        crumbs={crumbs}
        note="Free valuation at five branches · No appointment"
      />

      <Section eyebrow="What we buy" title="Choose the service that matches your gold">
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {serviceContent.map((service) => (
            <li key={service.slug} className="h-full">
              <Link
                href={service.slug}
                className="glass glass-gold group flex h-full flex-col rounded-[1.4rem] p-6 transition-all duration-700 hover:-translate-y-1 hover:border-gold/45"
              >
                <span className="text-[0.55rem] uppercase tracking-[0.24em] text-gold-bright">
                  {service.serviceType}
                </span>
                <BilingualHeading
                  as="h2"
                  className="mt-3 font-display text-[1.3rem] leading-tight text-bone transition-colors group-hover:text-gold-bright"
                >
                  {service.h1}
                </BilingualHeading>
                <p className="mt-3 flex-1 text-[0.85rem] leading-[1.75] text-ash">
                  {service.metaDescription}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 border-t border-line-soft pt-4 text-[0.58rem] uppercase tracking-[0.2em] text-ash transition-colors group-hover:text-gold-bright">
                  Read the detail
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}

          <li className="h-full">
            <Link
              href="/silver-buyers-in-hyderabad"
              className="glass glass-gold group flex h-full flex-col rounded-[1.4rem] p-6 transition-all duration-700 hover:-translate-y-1 hover:border-gold/45"
            >
              <span className="text-[0.55rem] uppercase tracking-[0.24em] text-gold-bright">
                Silver buying
              </span>
              <BilingualHeading
                as="h2"
                className="mt-3 font-display text-[1.3rem] leading-tight text-bone transition-colors group-hover:text-gold-bright"
              >
                Silver Buyers in Hyderabad
              </BilingualHeading>
              <p className="mt-3 flex-1 text-[0.85rem] leading-[1.75] text-ash">
                Silver jewellery, coins, bars, utensils and old silver articles,
                weighed and checked at the counter with the rate confirmed for the
                day.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 border-t border-line-soft pt-4 text-[0.58rem] uppercase tracking-[0.2em] text-ash transition-colors group-hover:text-gold-bright">
                Read the detail
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </span>
            </Link>
          </li>
        </ul>
      </Section>

      <Section tone="soft" eyebrow="The process" title="The same four steps, at every branch">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Weigh",
              copy: "On a certified scale, item by item, with the reading shown to you and stones removed first.",
            },
            {
              title: "Test",
              copy: "Purity measured non-destructively at the counter. Nothing is cut, filed or melted during valuation.",
            },
            {
              title: "Calculate",
              copy: "Weight × purity × the per-gram rate, less any deduction stated in rupees before you agree.",
            },
            {
              title: "Pay",
              copy: "Cash within legal limits, or bank transfer, UPI or cheque in your name, the same day.",
            },
          ].map((step, index) => (
            <div key={step.title} className="glass rounded-2xl p-5">
              <span className="font-display text-[0.8rem] tracking-[0.2em] text-gold-bright tabular-nums">
                0{index + 1}
              </span>
              <BilingualHeading as="h3" className="mt-3 font-display text-[1.1rem] text-bone">
                {step.title}
              </BilingualHeading>
              <p className="mt-2 text-[0.82rem] leading-[1.75] text-ash">{step.copy}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-[0.75rem] uppercase tracking-[0.16em] text-ash">
          Questions about a specific item? Call {site.phoneDisplay}
        </p>
      </Section>

      <Section eyebrow="Doorstep" title="Cannot travel to a branch?">
        <p className="max-w-3xl text-[0.93rem] leading-[1.9] text-ash">
          AK Gold Company can arrange a doorstep valuation for gold or silver you
          want to sell. Request a visit by phone or WhatsApp with the items, your
          area and pincode. The branch confirms coverage, a time and any visit
          charge before the visit, and the valuation happens in front of you at
          your home.
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {[
            {
              href: "/doorstep-gold-buying-hyderabad",
              label: "Doorstep Gold Buying in Hyderabad",
              copy: "Old, broken and coin gold valued at home.",
            },
            {
              href: "/doorstep-silver-buying-hyderabad",
              label: "Doorstep Silver Buying in Hyderabad",
              copy: "Old silver jewellery, articles and utensils valued at home.",
            },
          ].map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="glass glass-gold group flex h-full flex-col rounded-[1.3rem] p-5 transition-all duration-500 hover:border-gold/45"
              >
                <span className="text-[0.92rem] text-bone transition-colors group-hover:text-gold-bright">
                  {item.label}
                </span>
                <span className="mt-1.5 flex-1 text-[0.82rem] leading-[1.7] text-ash">
                  {item.copy}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="soft" eyebrow="Where" title="Five branches across Hyderabad">
        <BranchCards compact />
      </Section>

      <CtaBand />
      <JsonLd
        data={graph([
          webPageNode({
            path: "/services",
            title: "Gold Buying Services in Hyderabad",
            description:
              "Old gold, broken gold, jewellery, coins and pledged gold buying across five Hyderabad branches.",
          }),
          breadcrumbNode(crumbs),
        ])}
      />
    </PageShell>
  );
}
