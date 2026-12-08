import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { BranchCards } from "@/components/site/BranchCards";
import { CtaBand, PageHero, PageShell, Section } from "@/components/site/PageShell";
import { BilingualHeading } from "@/components/site/BilingualHeading";
import { JsonLd } from "@/components/site/JsonLd";
import { RelatedLinks } from "@/components/site/ContentBlocks";
import { breadcrumbNode, graph, pageMetadata, webPageNode } from "@/lib/seo";
import { branches, site } from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Locations", path: "/locations" },
];

export const metadata: Metadata = pageMetadata({
  title: "Gold Buying Branches in Hyderabad | 5 Locations | AK Gold",
  description:
    "Five gold buying branches in Hyderabad: Kukatpally, Chanda Nagar, Chinthal, Beeramguda and Punjagutta. Addresses, pincodes, directions and the areas each one serves.",
  path: "/locations",
  keywords: ["gold buyers near me", "gold buying branches hyderabad"],
});

export default function LocationsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Locations · Hyderabad"
        h1="Gold Buying Branches in Hyderabad"
        intro={[
          "We have five counters across Hyderabad: Kukatpally, Chanda Nagar, Chinthal, Beeramguda and Punjagutta. The process, the purity testing and the rate are the same at all five — pick the one you can reach without crossing the city.",
          "Each branch page lists the full address, pincode, landmark, the localities it serves and turn-by-turn directions. Call before you travel so we can confirm the counter is open and tell you today's per-gram rate.",
        ]}
        crumbs={crumbs}
        note="Call to confirm today's branch timings · Walk-ins welcome"
      />

      <Section eyebrow="Find your branch" title="Five counters, open to walk-ins">
        <BranchCards />
      </Section>

      <Section tone="soft" eyebrow="Areas served" title="Which branch covers your locality">
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {branches.map((branch) => (
            <li key={branch.slug} className="rounded-[1.2rem] border border-line-soft bg-veil-soft p-5">
              <Link
                href={`/locations/${branch.slug}`}
                className="group inline-flex items-center gap-2 text-[0.9rem] text-bone transition-colors hover:text-gold-bright"
              >
                <MapPin className="h-3 w-3 text-gold" strokeWidth={1.6} aria-hidden="true" />
                Gold buyers in {branch.name}
                <ArrowUpRight className="h-3 w-3 opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <p className="mt-2 text-[0.78rem] leading-relaxed text-ash">
                {branch.areas.join(" · ")}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-2xl text-[0.85rem] leading-[1.8] text-ash">
          We do not claim branches in areas where we do not have one. If you are
          in Gachibowli, Banjara Hills, Secunderabad or Dilsukhnagar, the
          nearest counters are Punjagutta and Kukatpally — call and we will tell
          you which is quicker on the day.
        </p>
      </Section>

      <Section eyebrow="Before you travel" title="What to bring to any branch">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "The gold", copy: "In whatever condition it is in, including broken pieces and single earrings." },
            { title: "Photo ID", copy: "Aadhaar, PAN, voter ID or driving licence. Required for every purchase." },
            { title: "Bill, if you have it", copy: "Helpful for speed, not required, and it does not change the price." },
            { title: "Bank details", copy: "For larger amounts paid by transfer rather than cash." },
          ].map((item) => (
            <div key={item.title} className="glass rounded-2xl p-5">
              <BilingualHeading as="h3" className="font-display text-[1.05rem] text-bone">
                {item.title}
              </BilingualHeading>
              <p className="mt-2 text-[0.82rem] leading-[1.75] text-ash">{item.copy}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-[0.75rem] uppercase tracking-[0.16em] text-ash">
          Any questions before travelling? Call {site.phoneDisplay}
        </p>
      </Section>

      <CtaBand />
      <RelatedLinks
        heading="Popular pages"
        links={[
          { href: "/sell-gold-hyderabad", label: "Sell gold in Hyderabad" },
          { href: "/old-gold-buyers-hyderabad", label: "Old gold buyers" },
          { href: "/broken-gold-buyers-hyderabad", label: "Broken gold buyers" },
          { href: "/gold-rate-today-hyderabad", label: "Gold rate today" },
          { href: "/gold-buyers-in-hyderabad", label: "Compare gold buyers in Hyderabad" },
        ]}
      />

      <JsonLd
        data={graph([
          webPageNode({
            path: "/locations",
            title: "Gold Buying Branches in Hyderabad",
            description:
              "Five gold buying branches in Hyderabad with addresses, pincodes and directions.",
          }),
          breadcrumbNode(crumbs),
        ])}
      />
    </PageShell>
  );
}
