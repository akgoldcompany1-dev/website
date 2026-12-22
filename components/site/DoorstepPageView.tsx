import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { BranchList } from "@/components/site/BranchCards";
import { ContentBlocks, FaqList, RelatedLinks } from "@/components/site/ContentBlocks";
import { DoorstepEnquiry } from "@/components/site/DoorstepEnquiry";
import { CtaBand, PageHero, PageShell, Section } from "@/components/site/PageShell";
import { BilingualHeading } from "@/components/site/BilingualHeading";
import { JsonLd } from "@/components/site/JsonLd";
import {
  breadcrumbNode,
  faqNode,
  graph,
  pageMetadata,
  serviceNode,
  webPageNode,
} from "@/lib/seo";
import { branches, site, waLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/icons";
import type { DoorstepPage } from "@/lib/content/doorstep";

export function doorstepMetadata(page: DoorstepPage): Metadata {
  return pageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: page.slug,
    keywords: [
      page.keyword,
      page.metal === "gold"
        ? "gold buyers at home hyderabad"
        : "silver buyers at home hyderabad",
      `doorstep ${page.metal} buying hyderabad`,
    ],
  });
}

export function DoorstepPageView({ page }: { page: DoorstepPage }) {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: page.h1, path: page.slug },
  ];

  return (
    <PageShell>
      <PageHero
        eyebrow={page.eyebrow}
        h1={page.h1}
        intro={page.intro}
        crumbs={crumbs}
        note={page.heroNote}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-8">
            <ContentBlocks sections={page.sections} />
          </div>

          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="glass glass-gold rounded-[1.4rem] p-6">
                <p className="eyebrow">Request a visit</p>
                <p className="mt-3 text-[0.88rem] leading-[1.8] text-ash">
                  Tell us what you have, your area and pincode. We confirm
                  coverage, a time and any visit charge before anything is
                  arranged.
                </p>
                <a
                  href={site.phoneHref}
                  data-track="call"
                  className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-[linear-gradient(135deg,#f9edd2,#e0bd76_38%,#c79b45_68%,#8f6a24)] px-5 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-on-gold"
                >
                  <Phone className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                  {site.phoneDisplay}
                </a>
                <a
                  href={waLink(
                    `Hello AK Gold Company, I would like to request a doorstep ${page.metal} valuation. Please confirm if my area is covered.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="whatsapp"
                  className="mt-2.5 inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full border border-line px-5 text-[0.64rem] uppercase tracking-[0.16em] text-bone/85 transition-colors hover:border-gold/45 hover:text-gold-bright"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5 text-gold" />
                  WhatsApp
                </a>
                <Link
                  href="#doorstep-enquiry"
                  className="mt-2.5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-line px-5 text-[0.64rem] uppercase tracking-[0.16em] text-bone/70 transition-colors hover:border-gold/45 hover:text-gold-bright"
                >
                  Doorstep request form
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-6 rounded-[1.4rem] border border-line-soft bg-veil-soft p-5">
                <p className="text-[0.55rem] uppercase tracking-[0.26em] text-gold-bright">
                  Five branches
                </p>
                <div className="mt-3">
                  <BranchList />
                </div>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      <Section
        id="coverage"
        tone="soft"
        eyebrow="Coverage"
        title="Which branch arranges your doorstep visit"
      >
        <p className="max-w-3xl text-[0.93rem] leading-[1.9] text-ash">
          Each doorstep visit is arranged from the branch nearest to you. These
          are the localities each branch serves. If your area is not listed,
          call and ask before assuming a visit is possible.
        </p>
        <ul className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {branches.map((branch) => (
            <li key={branch.slug} className="rounded-[1.2rem] border border-line-soft bg-veil-soft p-5">
              <Link
                href={`/locations/${branch.slug}`}
                className="group inline-flex items-center gap-2 text-[0.95rem] text-bone transition-colors hover:text-gold-bright"
              >
                <MapPin className="h-3.5 w-3.5 text-gold" strokeWidth={1.6} aria-hidden="true" />
                {branch.name}
                <ArrowUpRight
                  className="h-3 w-3 opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <p className="mt-2 text-[0.8rem] leading-[1.7] text-ash">
                {branch.areas.join(" · ")}
              </p>
              <p className="mt-2 text-[0.72rem] leading-relaxed text-ash">
                {branch.streetAddress} · {branch.pincode}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="doorstep-enquiry">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="eyebrow">Contact and request</p>
            <BilingualHeading as="h2" className="mt-4 font-display text-bone">
              {page.formHeading}
            </BilingualHeading>
            <p className="mt-5 max-w-xl text-[0.95rem] leading-[1.85] text-ash">
              {page.formIntro}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={site.phoneHref}
                data-track="call"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-[linear-gradient(135deg,#f9edd2,#e0bd76_38%,#c79b45_68%,#8f6a24)] px-6 text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-on-gold transition-all duration-500 hover:brightness-[1.06]"
              >
                Call {site.phoneDisplay}
              </a>
              <Link
                href="/locations"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-line px-6 text-[0.66rem] uppercase tracking-[0.14em] text-bone/70 transition-colors hover:border-gold/45 hover:text-gold-bright"
              >
                All branches
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
            <dl className="mt-8 grid gap-4 border-t border-line-soft pt-6 sm:grid-cols-2">
              <div>
                <dt className="text-[0.55rem] uppercase tracking-[0.26em] text-ash">Phone</dt>
                <dd className="mt-1.5 text-[0.92rem] text-bone tabular-nums">{site.phoneDisplay}</dd>
              </div>
              <div>
                <dt className="text-[0.55rem] uppercase tracking-[0.26em] text-ash">Email</dt>
                <dd className="mt-1.5 break-all text-[0.92rem] text-bone">{site.email}</dd>
              </div>
              <div>
                <dt className="text-[0.55rem] uppercase tracking-[0.26em] text-ash">Timings</dt>
                <dd className="mt-1.5 text-[0.92rem] text-bone">{site.hoursDisplay}</dd>
              </div>
              <div>
                <dt className="text-[0.55rem] uppercase tracking-[0.26em] text-ash">Keep ready</dt>
                <dd className="mt-1.5 text-[0.92rem] text-bone">
                  The {page.metal} and a government photo ID
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5">
            <DoorstepEnquiry
              metal={page.metal}
              heading={page.formHeading}
              intro={page.formIntro}
              itemOptions={page.itemOptions}
            />
          </div>
        </div>
      </Section>

      <FaqList
        items={page.faqs}
        tone="soft"
        heading={`Doorstep ${page.metal} buying questions`}
      />

      <CtaBand
        title={
          page.metal === "gold"
            ? "Sell your gold from home, or at a branch"
            : "Sell your silver from home, or at a branch"
        }
        copy={`Request a doorstep visit by phone or WhatsApp, or walk into any of our five Hyderabad branches with your ${page.metal} and a photo ID. In both cases the weight, purity and price are shown to you before you decide.`}
      />

      <RelatedLinks heading="Related pages" links={page.related} />

      <JsonLd
        data={graph([
          webPageNode({
            path: page.slug,
            title: page.metaTitle,
            description: page.metaDescription,
          }),
          breadcrumbNode(crumbs),
          serviceNode({
            name: page.h1,
            description: page.metaDescription,
            path: page.slug,
            serviceType: page.serviceType,
          }),
          faqNode(page.faqs, page.slug),
        ])}
      />
    </PageShell>
  );
}
