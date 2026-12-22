import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CtaBand, PageHero, PageShell, Section } from "@/components/site/PageShell";
import { BilingualHeading } from "@/components/site/BilingualHeading";
import { JsonLd } from "@/components/site/JsonLd";
import { breadcrumbNode, faqNode, graph, pageMetadata, webPageNode } from "@/lib/seo";
import { faqs, faqGroups } from "@/lib/content/faqs";
import { site } from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "FAQ", path: "/faq" },
];

export const metadata: Metadata = pageMetadata({
  title: "Sell Gold & Silver in Hyderabad — FAQs | AK Gold Company",
  description:
    "How gold and silver are valued, whether you need a bill, what to bring, doorstep service and payment. Straight answers from a Hyderabad buyer.",
  path: "/faq",
  keywords: [
    "sell gold hyderabad",
    "sell silver hyderabad",
    "gold selling questions hyderabad",
    "gold buyers hyderabad faq",
  ],
});

export default function FaqPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Questions · Hyderabad"
        h1="Selling Gold and Silver in Hyderabad: Straight Answers"
        intro={[
          "These are the questions we are asked at the counter every day — whether a bill is needed, why the offer is lower than the showroom rate, what documents to bring, how silver is valued, how doorstep visits work and how large payments are handled.",
          "Nothing here is a sales pitch. Where a rule can change or depends on your situation, we say so and point you to someone qualified to confirm it.",
        ]}
        crumbs={crumbs}
        note={`Not answered here? Call ${site.phoneDisplay}`}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-3">
            <nav aria-label="FAQ sections" className="lg:sticky lg:top-28">
              <p className="text-[0.55rem] uppercase tracking-[0.26em] text-gold-bright">
                On this page
              </p>
              <ul className="mt-4 space-y-2">
                {faqGroups.map((group) => (
                  <li key={group}>
                    <a
                      href={`#${group.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                      className="text-[0.82rem] text-ash transition-colors hover:text-gold-bright"
                    >
                      {group}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="lg:col-span-9">
            <div className="space-y-12">
              {faqGroups.map((group) => (
                <section
                  key={group}
                  id={group.toLowerCase().replace(/[^a-z]+/g, "-")}
                  className="scroll-mt-28"
                >
                  <BilingualHeading
                    as="h2"
                    className="font-display text-[clamp(1.4rem,2.6vw,2rem)] leading-tight text-bone"
                  >
                    {group}
                  </BilingualHeading>
                  <div className="mt-5 divide-y divide-line-soft border-y border-line-soft">
                    {faqs
                      .filter((faq) => faq.group === group)
                      .map((faq) => (
                        <details key={faq.q} className="group py-4">
                          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 [&::-webkit-details-marker]:hidden">
                            <BilingualHeading
                              as="h3"
                              className="text-[0.95rem] font-normal leading-snug text-bone transition-colors group-hover:text-gold-bright"
                              pauseOnTap={false}
                            >
                              {faq.q}
                            </BilingualHeading>
                            <span
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 text-gold-bright transition-transform duration-300 group-open:rotate-45"
                            >
                              +
                            </span>
                          </summary>
                          <p className="mt-3 max-w-2xl pr-6 text-[0.9rem] leading-[1.85] text-ash">
                            {faq.a}
                          </p>
                        </details>
                      ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section tone="soft" eyebrow="Keep reading" title="The questions that deserve a longer answer">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { href: "/blog/selling-gold-without-bill-hyderabad", label: "Selling gold without a bill" },
            { href: "/blog/why-gold-buyers-deduct-making-charges", label: "Why deductions happen" },
            { href: "/blog/selling-gold-documents-cash-limits-hyderabad", label: "Documents and cash limits" },
            { href: "/sell-gold-hyderabad", label: "How selling works" },
            { href: "/release-pledged-gold-hyderabad", label: "Releasing pledged gold" },
            { href: "/gold-rate-today-hyderabad", label: "How the gold rate is set" },
          ].map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-line-soft bg-veil-soft p-4 text-[0.85rem] text-bone/85 transition-colors hover:border-gold/40 hover:text-gold-bright"
              >
                {link.label}
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-ash" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand />
      <JsonLd
        data={graph([
          webPageNode({
            path: "/faq",
            title: "Selling Gold and Silver in Hyderabad — FAQs",
            description:
              "Answers on gold and silver pricing, purity testing, documents, doorstep service and payment for sellers in Hyderabad.",
          }),
          breadcrumbNode(crumbs),
          faqNode(
            faqs.map((faq) => ({ q: faq.q, a: faq.a })),
            "/faq",
          ),
        ])}
      />
    </PageShell>
  );
}
