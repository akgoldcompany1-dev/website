import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { BranchList } from "@/components/site/BranchCards";
import { ContentBlocks, FaqList, RelatedLinks } from "@/components/site/ContentBlocks";
import { CtaBand, PageHero, PageShell, Section } from "@/components/site/PageShell";
import { JsonLd } from "@/components/site/JsonLd";
import {
  breadcrumbNode,
  faqNode,
  graph,
  pageMetadata,
  serviceNode,
  webPageNode,
} from "@/lib/seo";
import { site, waLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/icons";
import type { ServicePage } from "@/lib/content/services";

export function serviceMetadata(page: ServicePage): Metadata {
  return pageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: page.slug,
    keywords: [page.keyword],
  });
}

export function ServicePageView({ page }: { page: ServicePage }) {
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
                <p className="eyebrow">Talk to a branch</p>
                <p className="mt-3 text-[0.88rem] leading-[1.8] text-ash">
                  Ask for the per-gram rate before you travel. We will tell you
                  the exact figure for 22K, 24K and 18K on the day.
                </p>
                <a
                  href={site.phoneHref}
                  data-track="call"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[linear-gradient(135deg,#f9edd2,#e0bd76_38%,#c79b45_68%,#8f6a24)] px-5 py-3 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-on-gold"
                >
                  <Phone className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                  {site.phoneDisplay}
                </a>
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="whatsapp"
                  className="mt-2.5 inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-line px-5 py-3 text-[0.62rem] uppercase tracking-[0.18em] text-bone/80 transition-colors hover:border-gold/45 hover:text-gold-bright"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5 text-gold" />
                  WhatsApp
                </a>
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

      <FaqList items={page.faqs} tone="soft" heading="Questions about this service" />
      <CtaBand />
      <RelatedLinks links={page.related} />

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
