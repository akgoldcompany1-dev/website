import type { Metadata } from "next";
import { BranchCards } from "@/components/site/BranchCards";
import { CtaBand, PageHero, PageShell, Section } from "@/components/site/PageShell";
import { BilingualHeading } from "@/components/site/BilingualHeading";
import { JsonLd } from "@/components/site/JsonLd";
import { breadcrumbNode, graph, pageMetadata, webPageNode } from "@/lib/seo";
import { branches, site } from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
];

export const metadata: Metadata = pageMetadata({
  title: "About AK Gold Company | Gold Buyers in Hyderabad",
  description:
    "AK Gold Company is a gold and silver buying company in Hyderabad with five branches and doorstep service. Old, broken and pledged gold and old silver bought with the price shown before you decide.",
  path: "/about",
  keywords: ["gold buyers hyderabad", "about ak gold company"],
});

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About · Hyderabad"
        h1="About AK Gold Company"
        intro={[
          "AK Gold Company is a gold and silver buying company in Hyderabad with five counters: Kukatpally, Chanda Nagar, Chinthal, Beeramguda and Punjagutta, plus a doorstep service. We buy old, unused and broken gold jewellery, coins and ornaments, old silver jewellery, ornaments and eligible silver articles. We also help customers settle a gold loan so the pledged jewellery can be sold.",
          "We are not a jewellery showroom, a lender, a pawnbroker or a financial adviser. We buy gold and silver from customers, and we do it with the weighing, the purity test and the per-gram rate visible to the person selling.",
        ]}
        crumbs={crumbs}
        note="Five branches · Walk-ins welcome"
      />

      <Section eyebrow="How we work" title="Three rules that do not change between branches">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: "The metal decides the price",
              copy: "Not the design, not the shop it came from, and not whether the piece still looks new. Weight and tested purity, at the rate in force that day.",
            },
            {
              title: "The calculation is written down",
              copy: "Weight, purity reading, per-gram rate and any deduction, as a sum you can check yourself. A single round figure tells you nothing.",
            },
            {
              title: "You can always say no",
              copy: "The valuation is free and the gold stays in your hand until you accept. Nothing is sent away to be tested, and nothing is melted during a valuation.",
            },
          ].map((item) => (
            <div key={item.title} className="glass rounded-[1.3rem] p-6">
              <BilingualHeading as="h2" className="font-display text-[1.2rem] leading-tight text-bone">
                {item.title}
              </BilingualHeading>
              <p className="mt-3 text-[0.86rem] leading-[1.8] text-ash">{item.copy}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="soft" eyebrow="What we do not do" title="The limits, stated plainly">
        <ul className="grid max-w-4xl gap-3">
          {[
            "We do not lend money against gold. If you need a loan, a bank or an NBFC is the right place.",
            "We do not publish a fixed daily rate in page copy, because a stale rate misleads the person using it. The rate is confirmed by phone or at the counter.",
            "We do not claim to pay the \"highest price\" or the \"best rate\" — those are unverifiable, and every buyer says them. Compare the per-gram figure instead.",
            "We do not buy imitation jewellery, gold-plated items or gold we cannot legally purchase.",
            "We do not value from a bill or a hallmark stamp alone. The tested reading is what the price is based on.",
          ].map((line) => (
            <li key={line} className="flex gap-3 rounded-2xl border border-line-soft bg-veil-soft p-4 text-[0.88rem] leading-[1.8] text-ash">
              <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section eyebrow="Our branches" title={`Five counters across Hyderabad`}>
        <p className="mb-8 max-w-2xl text-[0.9rem] leading-[1.85] text-ash">
          Each branch has its own page with the full address, pincode, landmark
          and the localities it serves. The number is the same at all five:
          {" "}
          <a href={site.phoneHref} data-track="call" className="text-gold-bright underline underline-offset-4">
            {site.phoneDisplay}
          </a>
          .
        </p>
        <BranchCards />
        <p className="mt-6 max-w-2xl text-[0.8rem] leading-[1.8] text-ash">
          Areas such as Gachibowli, Banjara Hills, Secunderabad and Dilsukhnagar
          are served from Punjagutta or Kukatpally. We do not claim a branch in
          an area where we do not have one.
        </p>
      </Section>

      <Section tone="soft" eyebrow="Contact" title="Talk to us before you travel">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="glass rounded-2xl p-5">
            <BilingualHeading as="h3" className="text-[0.55rem] uppercase tracking-[0.24em] text-gold-bright">
              Phone
            </BilingualHeading>
            <a
              href={site.phoneHref}
              data-track="call"
              className="mt-2 block text-[1rem] text-bone tabular-nums transition-colors hover:text-gold-bright"
            >
              {site.phoneDisplay}
            </a>
            <p className="mt-2 text-[0.75rem] text-ash">{site.hoursDisplay}</p>
          </div>
          <div className="glass rounded-2xl p-5">
            <BilingualHeading as="h3" className="text-[0.55rem] uppercase tracking-[0.24em] text-gold-bright">
              Email
            </BilingualHeading>
            <a
              href={`mailto:${site.email}`}
              className="mt-2 block break-all text-[0.9rem] text-bone transition-colors hover:text-gold-bright"
            >
              {site.email}
            </a>
            <p className="mt-2 text-[0.75rem] text-ash">For documents and enquiries</p>
          </div>
          <div className="glass rounded-2xl p-5">
            <BilingualHeading as="h3" className="text-[0.55rem] uppercase tracking-[0.24em] text-gold-bright">
              Branches
            </BilingualHeading>
            <p className="mt-2 text-[0.9rem] text-bone">
              {branches.map((branch) => branch.name).join(" · ")}
            </p>
            <p className="mt-2 text-[0.75rem] text-ash">Walk in, no appointment needed</p>
          </div>
        </div>
      </Section>

      <CtaBand />
      <JsonLd
        data={graph([
          webPageNode({
            path: "/about",
            title: "About AK Gold Company",
            description:
              "A gold buying business in Hyderabad with five branches and a visible valuation process.",
          }),
          breadcrumbNode(crumbs),
        ])}
      />
    </PageShell>
  );
}
