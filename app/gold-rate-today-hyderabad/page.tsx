import type { Metadata } from "next";
import { ContentBlocks, FaqList, RelatedLinks } from "@/components/site/ContentBlocks";
import { CtaBand, PageHero, PageShell, Section } from "@/components/site/PageShell";
import { GoldCalculator } from "@/components/site/GoldCalculator";
import { RatePanel } from "@/components/site/RatePanel";
import { JsonLd } from "@/components/site/JsonLd";
import {
  breadcrumbNode,
  faqNode,
  graph,
  pageMetadata,
  webPageNode,
} from "@/lib/seo";
import { getServicePage } from "@/lib/content/services";

const page = getServicePage("/gold-rate-today-hyderabad")!;

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Gold rate today", path: "/gold-rate-today-hyderabad" },
];

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.slug,
  keywords: [
    "gold rate today hyderabad",
    "gold rate in hyderabad today",
    "22 carat gold rate today hyderabad",
    "gold price today hyderabad",
  ],
});

export default function GoldRatePage() {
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
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <RatePanel />
          </div>
          <div className="lg:col-span-7">
            <GoldCalculator />
          </div>
        </div>
      </Section>

      <Section tone="soft">
        <ContentBlocks sections={page.sections} />
      </Section>

      <FaqList items={page.faqs} heading="Gold rate questions" />
      <CtaBand title="Get today's rate before you travel" />
      <RelatedLinks links={page.related} />

      <JsonLd
        data={graph([
          webPageNode({
            path: page.slug,
            title: page.metaTitle,
            description: page.metaDescription,
          }),
          breadcrumbNode(crumbs),
          faqNode(page.faqs, page.slug),
        ])}
      />
    </PageShell>
  );
}
