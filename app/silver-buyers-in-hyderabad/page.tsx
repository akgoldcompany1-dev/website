import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Boxes, Coins, Gem, Sparkles, Utensils } from "lucide-react";
import { PageShell, Section, CtaBand } from "@/components/site/PageShell";
import { SilverHero } from "@/components/silver/SilverHero";
import { SilverEnquiry } from "@/components/silver/SilverEnquiry";
import { BranchCards, BranchList } from "@/components/site/BranchCards";
import { ContentBlocks, FaqList, RelatedLinks } from "@/components/site/ContentBlocks";
import { JsonLd } from "@/components/site/JsonLd";
import { BilingualHeading } from "@/components/site/BilingualHeading";
import { breadcrumbNode, faqNode, graph, pageMetadata, serviceNode, webPageNode } from "@/lib/seo";
import { branches, site, waLink } from "@/lib/site";
import {
  SILVER_PATH,
  silverCategories,
  silverFaqs,
  silverKeywords,
  silverMeta,
  silverRelated,
  silverSections,
} from "@/lib/content/silver";
import { WhatsAppIcon } from "@/components/icons";

export const metadata: Metadata = pageMetadata({
  title: silverMeta.title,
  description: silverMeta.description,
  path: SILVER_PATH,
  keywords: silverKeywords,
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Silver Buyers in Hyderabad", path: SILVER_PATH },
];

const icons = {
  gem: Gem,
  coins: Coins,
  boxes: Boxes,
  utensils: Utensils,
  sparkles: Sparkles,
} as const;

export default function SilverBuyersPage() {
  return (
    <PageShell>
      <SilverHero />

      <Section eyebrow="What we buy" title="Silver we buy in Hyderabad">
        <p className="max-w-3xl text-[0.95rem] leading-[1.85] text-ash">
          Five kinds of silver arrive at our counters most often. Each one is
          weighed and checked separately, so a mixed collection is valued piece
          by piece instead of as one figure.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-5 xl:gap-4">
          {silverCategories.map((category) => {
            const Icon = icons[category.icon];
            return (
              <li key={category.title} className="h-full">
                <article className="glass glass-gold flex h-full flex-col rounded-[1.3rem] p-5 transition-all duration-700 hover:-translate-y-1 hover:border-gold/45">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/25 bg-[linear-gradient(140deg,rgba(247,232,198,0.16),rgba(216,178,100,0.04))] text-gold-bright">
                    <Icon className="h-4 w-4" strokeWidth={1.4} aria-hidden="true" />
                  </span>
                  <BilingualHeading as="h3" className="mt-5 font-display text-[1.1rem] leading-tight text-bone">
                    {category.title}
                  </BilingualHeading>
                  <p className="mt-2 flex-1 text-[0.85rem] leading-[1.7] text-ash">{category.copy}</p>
                </article>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section tone="soft">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-8">
            <ContentBlocks sections={silverSections} />
          </div>

          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="glass glass-gold rounded-[1.4rem] p-6">
                <p className="eyebrow">Ask for the silver rate</p>
                <p className="mt-3 text-[0.88rem] leading-[1.8] text-ash">
                  The silver rate changes daily, so we confirm the figure at the
                  counter on the day you visit. Ask for it before you travel.
                </p>
                <a
                  href={site.phoneHref}
                  data-track="call"
                  className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-[linear-gradient(135deg,#f9edd2,#e0bd76_38%,#c79b45_68%,#8f6a24)] px-5 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-on-gold"
                >
                  {site.phoneDisplay}
                </a>
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="whatsapp"
                  className="mt-2.5 inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full border border-line px-5 text-[0.64rem] uppercase tracking-[0.16em] text-bone/85 transition-colors hover:border-gold/45 hover:text-gold-bright"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5 text-gold" />
                  WhatsApp
                </a>
              </div>

              <div className="mt-6 rounded-[1.4rem] border border-line-soft bg-veil-soft p-5">
                <p className="text-[0.55rem] uppercase tracking-[0.26em] text-gold-bright">Five branches</p>
                <div className="mt-3">
                  <BranchList />
                </div>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      <Section
        eyebrow="Locations"
        title="Where to sell silver in Hyderabad"
        id="branches"
      >
        <p className="max-w-3xl text-[0.95rem] leading-[1.85] text-ash">
          Silver is valued at all five AK Gold Company branches. Call the branch
          you plan to visit before travelling so the counter is open and a staff
          member is free for the valuation.
        </p>
        <div className="mt-8">
          <BranchCards compact />
        </div>
      </Section>

      <Section tone="soft" id="silver-enquiry">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="eyebrow">Contact and enquiry</p>
            <BilingualHeading as="h2" className="mt-4 font-display text-bone">
              Speak to a branch about your silver
            </BilingualHeading>
            <p className="mt-5 max-w-xl text-[0.95rem] leading-[1.85] text-ash">
              Tell us what you have and roughly how much it weighs. We will confirm
              the silver rate in force that day and the branch that suits you. If
              the quantity is large, ask for a time so the valuation is not
              squeezed between walk-ins.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={site.phoneHref}
                data-track="call"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-[linear-gradient(135deg,#f9edd2,#e0bd76_38%,#c79b45_68%,#8f6a24)] px-6 text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-on-gold transition-all duration-500 hover:brightness-[1.06]"
              >
                Call {site.phoneDisplay}
              </a>
              <a
                href={branches[0].directions}
                target="_blank"
                rel="noopener noreferrer"
                data-track="directions"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-line px-6 text-[0.66rem] uppercase tracking-[0.14em] text-bone/85 transition-colors hover:border-gold/45 hover:text-gold-bright"
              >
                Directions to Kukatpally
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
                <dt className="text-[0.55rem] uppercase tracking-[0.26em] text-ash">Bring with you</dt>
                <dd className="mt-1.5 text-[0.92rem] text-bone">The silver and a government photo ID</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5">
            <SilverEnquiry />
          </div>
        </div>
      </Section>

      <FaqList items={silverFaqs} tone="soft" heading="Silver selling questions" />

      <CtaBand
        title="Bring your silver and see the weight"
        copy="Walk into any of our five Hyderabad branches with your silver and a photo ID. The items are weighed and checked at the counter, the figure is written down, and you decide only after you hear it. If the number does not suit you, you take the silver home."
        branchSlug="kukatpally"
      />

      <RelatedLinks heading="Related pages" links={silverRelated} />

      <JsonLd
        data={graph([
          webPageNode({
            path: SILVER_PATH,
            title: silverMeta.title,
            description: silverMeta.description,
          }),
          breadcrumbNode(crumbs),
          serviceNode({
            name: "Silver buyers in Hyderabad",
            description: silverMeta.description,
            path: SILVER_PATH,
            serviceType: "Silver buying",
          }),
          faqNode(silverFaqs, SILVER_PATH),
        ])}
      />
    </PageShell>
  );
}
