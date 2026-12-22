import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { PageShell, PageHero, Section, CtaBand } from "@/components/site/PageShell";
import { CompetitorTable } from "@/components/site/CompetitorTable";
import { FaqList, RelatedLinks } from "@/components/site/ContentBlocks";
import { BranchList } from "@/components/site/BranchCards";
import { JsonLd } from "@/components/site/JsonLd";
import { BilingualHeading } from "@/components/site/BilingualHeading";
import { breadcrumbNode, faqNode, graph, pageMetadata, webPageNode } from "@/lib/seo";
import { site } from "@/lib/site";

const PATH = "/gold-buyers-in-hyderabad";

export const metadata: Metadata = pageMetadata({
  title: "Trusted Gold Buyers in Hyderabad | AK Gold Company",
  description:
    "Looking for trusted gold buyers in Hyderabad? AK Gold Company offers transparent gold testing, valuation and convenient gold-buying services at verified branches and doorstep locations.",
  path: PATH,
  keywords: [
    "Trusted Gold Buyers in Hyderabad",
    "Trusted Old Gold Buyers in Hyderabad",
    "Reliable Gold Buyers in Hyderabad",
    "Genuine Gold Buyers in Hyderabad",
    "Best Gold Buyers in Hyderabad",
    "Gold Buyers Near Me",
    "gold buyers in Hyderabad",
    "old gold buyers in Hyderabad",
  ],
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Gold buyers in Hyderabad", path: PATH },
];

const faqs = [
  {
    q: "Which gold buyers are near me in Hyderabad?",
    a: "Every large gold-buying business in Hyderabad runs several counters, so the nearest one is usually within a few kilometres. The table on this page lists the localities each business publishes. Check the branch's own listing before travelling, because counters move and a listing can be months out of date.",
  },
  {
    q: "Is it better to sell to a large chain or a local buyer?",
    a: "Neither is automatically better. A chain usually has a published process and an office you can complain to; a local counter may be faster and more willing to negotiate on deduction. What matters is whether the same four things are shown to you: weight, purity reading, the per-gram rate, and any deduction in rupees.",
  },
  {
    q: "How many quotes should I get before selling old gold?",
    a: "Two is usually enough. The metal value is the same everywhere, so a second quote mostly tells you how much each buyer is deducting. If the two offers are within a small margin, pick the one whose process you understood better.",
  },
  {
    q: "Why do two gold buyers quote different prices for the same jewellery?",
    a: "Usually because of the purity reading and the deduction, not the headline rate. One counter may read a repaired bangle as 21K where another reads 22K, and one may charge a wastage percentage where another charges a flat amount. Ask for both figures in writing before you compare.",
  },
  {
    q: "Do I need a bill or hallmark certificate to sell gold in Hyderabad?",
    a: "No. Buyers test the actual purity of the metal, and hallmarking is evidence rather than a requirement. What you do need is a government photo ID, because identity verification is required for gold purchases.",
  },
  {
    q: "Can I sell gold that is still pledged with a bank or pawnbroker?",
    a: "Yes, but the loan has to be closed first, and the gold has to be released to you before it can be sold. Several buyers on this page, including AK Gold Company, help with that release, which means they settle the outstanding amount with your lender and then value the gold.",
  },
  {
    q: "Does AK Gold Company have a branch in Kukatpally?",
    a: "Yes. Our Kukatpally counter is opposite the ISKCON Temple in Allwyn Colony, and we have four more branches at Chanda Nagar, Chinthal, Beeramguda and Punjagutta. Call before you travel and we will confirm the counter is open and give you the rate for the day.",
  },
];

const trustFaqs = [
  {
    q: "How can I identify trusted gold buyers in Hyderabad?",
    a: "Look for a fixed address you can return to, identity verification as a normal step, a visible scale and a non-destructive purity test done in front of you, a written calculation showing weight, purity, rate and deduction, payment in your name by a method you chose, and a clear answer on whether the business is a buyer, a lender, or both. Compare two buyers on the same day using the same four numbers before you decide.",
  },
  {
    q: "How does AK Gold Company test old gold purity?",
    a: "At the counter, non-destructively, in front of you. Each item is weighed separately and tested; soldered joints, repairs and mixed-metal clasps can read below the hallmark. The reading is shown to you before any price is mentioned.",
  },
  {
    q: "Does AK Gold Company buy broken gold jewellery?",
    a: "Yes. Torn chains, single earrings, bent bangles, snapped clasps, melted pieces and workshop scrap are bought at the same gold-content rate as intact pieces. Stones and non-gold parts are removed before weighing.",
  },
  {
    q: "Can I sell old gold through doorstep service?",
    a: "Yes, where coverage allows. You request a visit by phone or WhatsApp, we confirm whether your area is covered and agree a time, and the gold is weighed, tested and valued in front of you at your home. Coverage is the first thing we confirm before arranging a visit.",
  },
  {
    q: "How is the value of old gold calculated?",
    a: "Weight in grams multiplied by purity multiplied by the per-gram rate for that purity, less any deduction stated upfront. Making charges, GST paid at purchase and design cost are not part of the metal value. The calculation is written down line by line before you decide.",
  },
  {
    q: "Where can I find AK Gold Company branches in Hyderabad?",
    a: "Five counters: Kukatpally, Chanda Nagar, Chinthal, Beeramguda and Punjagutta. Addresses and directions are on our locations page. Call before travelling to confirm the counter is open and to get the rate for the day.",
  },
];

const allFaqs = [...faqs, ...trustFaqs];

export default function GoldBuyersInHyderabadPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Comparison guide · Hyderabad"
        h1="Trusted Gold Buyers in Hyderabad: How to Compare Your Options"
        intro={[
          "There are more gold buyers in Hyderabad than most people realise — national chains, regional networks with a dozen counters, and single-shop buyers in most colonies. They all quote against the same metal rate, so the difference in what you are offered comes from somewhere else.",
          "This page explains how to compare them, what purity and weight actually do to the price, and the questions worth asking before you hand anything over. It also lists the gold-buying businesses we could verify in Hyderabad, with the branch each one publishes, so you can check the options yourself.",
        ]}
        crumbs={crumbs}
        note="AK Gold Company is an independent business. We are not affiliated with any company listed on this page."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-12 lg:col-span-8 lg:space-y-16">
            <article className="max-w-3xl">
              <BilingualHeading
                as="h2"
                className="font-display text-[clamp(1.45rem,2.6vw,2.1rem)] leading-[1.15] text-bone"
              >
                How to compare gold buyers in Hyderabad
              </BilingualHeading>
              <div className="mt-5 space-y-4 text-[0.93rem] leading-[1.9] text-ash">
                <p>
                  The gold rate you see on a rate board is a reference price for
                  pure metal, not an offer. Every buyer applies it differently,
                  and four numbers turn that rate into the amount you are
                  actually paid. Compare these four, in this order, and the
                  number of counters in the city stops mattering.
                </p>
              </div>
              <ol className="mt-6 space-y-4">
                {[
                  {
                    title: "The per-gram rate, for the purity they measured",
                    copy: "Ask which rate they are using for 22K specifically, and whether it is today's. A rate quoted from yesterday, or a single rate for all purities, is the first thing to question.",
                  },
                  {
                    title: "The purity reading, and how they got it",
                    copy: "A non-destructive test at the counter should give a reading you can see. If the number is simply announced, ask what it was measured on and whether solder or stones were excluded.",
                  },
                  {
                    title: "The deduction, in rupees",
                    copy: "Wastage, making charges, melting loss and 'processing' are all names for the same line item. Ask for the figure in rupees rather than a percentage, because a percentage is easy to apply twice.",
                  },
                  {
                    title: "The payment method and the timing",
                    copy: "Cash within legal limits, UPI, bank transfer or cheque. Ask which one applies to your amount before you agree, and whether the transfer happens at the counter or later.",
                  },
                ].map((item, index) => (
                  <li key={item.title} className="glass flex gap-4 rounded-2xl p-5">
                    <span className="font-display text-[1.05rem] leading-none text-gold-bright tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span className="block text-[0.92rem] font-medium tracking-[0.01em] text-bone">
                        {item.title}
                      </span>
                      <span className="mt-1.5 block text-[0.88rem] leading-[1.8] text-ash">
                        {item.copy}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 border-l border-gold/35 pl-4 text-[0.86rem] leading-[1.8] text-bone/75">
                If a counter will not write the four figures down, that is your
                answer. A buyer with a fair process has no reason to keep it
                verbal.
              </p>
            </article>

            <article className="max-w-3xl">
              <BilingualHeading
                as="h2"
                className="font-display text-[clamp(1.45rem,2.6vw,2.1rem)] leading-[1.15] text-bone"
              >
                How purity and weight affect what you are paid
              </BilingualHeading>
              <div className="mt-5 space-y-4 text-[0.93rem] leading-[1.9] text-ash">
                <p>
                  Gold is bought as metal, not as jewellery. That single fact
                  explains most of the surprises at the counter: the design, the
                  shop it came from and the making charge you paid have no
                  bearing on the buy-back value. What counts is how many grams
                  of actual gold the piece contains.
                </p>
                <p>
                  Purity is expressed in karats. 24K is treated as pure gold;
                  22K is about 91.6% gold, 18K about 75%, and 14K about 58.5%.
                  An item weighing 10 grams is therefore not 10 grams of gold.
                  Ten grams of 22K holds roughly 9.16 grams of gold, and that is
                  the quantity the rate is applied to.
                </p>
                <p>
                  As an example of the arithmetic only — not a quote, and not
                  today&apos;s rate — if the 22K rate were ₹1,000 per gram, 10
                  grams of 22K would work out to about ₹9,160 before deduction.
                  Any figure you are given should be traceable to those three
                  numbers: weight, purity, rate.
                </p>
              </div>
              <ul className="mt-5 space-y-3">
                {[
                  "Weight is measured on a scale you should be able to see, and stones, beads and non-gold fittings are excluded before the weight is used.",
                  "Repairs, solder joints and hollow bangles can read below the hallmark, because the alloy in them is not the same as the rest of the piece.",
                  "Coins and bars are usually the simplest valuation, since their declared purity tends to match what the test shows.",
                  "Broken, bent or single pieces are not worth less per gram than intact jewellery; there is no resale premium built into a buy-back price.",
                  "A hallmark is evidence of declared purity, not a guarantee of the measured figure, which is why the test still happens.",
                ].map((point) => (
                  <li
                    key={point.slice(0, 30)}
                    className="flex gap-3 text-[0.92rem] leading-[1.8] text-ash"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="max-w-3xl">
              <BilingualHeading
                as="h2"
                className="font-display text-[clamp(1.45rem,2.6vw,2.1rem)] leading-[1.15] text-bone"
              >
                Why it is worth getting a second quote
              </BilingualHeading>
              <div className="mt-5 space-y-4 text-[0.93rem] leading-[1.9] text-ash">
                <p>
                  The metal value of your gold is identical at every counter in
                  Hyderabad. It is set by the market, not by the shop. So when
                  two offers differ, the gap is entirely made of the purity
                  reading and the deduction — and finding that gap costs you one
                  extra visit.
                </p>
                <p>
                  That is the whole argument for comparing. You are not shopping
                  for gold; you are shopping for the smallest deduction applied
                  in the clearest way. A buyer who explains a slightly higher
                  deduction is more useful to you than one who quotes a better
                  number and will not show the working.
                </p>
                <p>
                  If you are selling a single small item, the difference between
                  two offers may be a few hundred rupees and a second trip may
                  not be worth your afternoon. For a collection of 50 grams or
                  more, the deduction is usually the largest variable in the
                  transaction, and it is worth an hour.
                </p>
              </div>
            </article>

            <article className="max-w-3xl">
              <BilingualHeading
                as="h2"
                className="font-display text-[clamp(1.45rem,2.6vw,2.1rem)] leading-[1.15] text-bone"
              >
                Questions to ask before you sell
              </BilingualHeading>
              <div className="mt-5 space-y-4 text-[0.93rem] leading-[1.9] text-ash">
                <p>
                  These are the questions that separate a transparent counter
                  from a vague one. Any established buyer should answer all of
                  them without hesitation.
                </p>
              </div>
              <ul className="mt-5 space-y-3">
                {[
                  "What is the per-gram rate you are using for the purity you measured?",
                  "Can I see the weight on the scale, with the stones removed?",
                  "How was the purity measured, and can I see the reading?",
                  "What is the total deduction, in rupees, and what is it for?",
                  "Will you write the weight, purity, rate and deduction down for me?",
                  "How will I be paid, and when — cash, UPI, transfer or cheque?",
                  "Do you buy without a bill, and is there any charge for the valuation?",
                  "If I decide not to sell, do I get the gold back immediately?",
                  "Do you also lend against gold, or only buy it? The two are different businesses and the paperwork is different.",
                ].map((point) => (
                  <li
                    key={point.slice(0, 30)}
                    className="flex gap-3 text-[0.92rem] leading-[1.8] text-ash"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="max-w-3xl">
              <BilingualHeading
                as="h2"
                className="font-display text-[clamp(1.45rem,2.6vw,2.1rem)] leading-[1.15] text-bone"
              >
                What to check before choosing a gold buyer
              </BilingualHeading>
              <div className="mt-5 space-y-4 text-[0.93rem] leading-[1.9] text-ash">
                <p>
                  Beyond the four numbers, a few practical things tell you
                  whether a counter is set up to buy gold properly rather than
                  opportunistically.
                </p>
              </div>
              <ul className="mt-5 space-y-3">
                {[
                  "A fixed address you can return to, not a phone number and a doorstep valuation as the only option.",
                  "Identity verification as a normal step. A buyer who does not ask for ID is not following the rules that protect you as the seller.",
                  "A visible scale and a non-destructive purity test done in front of you, not in a back room.",
                  "A written calculation you can keep — weight, purity, rate, deduction, net amount.",
                  "Payment in your name, by a method you chose, rather than a cash handover arranged off the premises.",
                  "A clear answer on whether they are a buyer, a lender, or both, because a pledged-gold transaction involves your lender as well.",
                ].map((point) => (
                  <li
                    key={point.slice(0, 30)}
                    className="flex gap-3 text-[0.92rem] leading-[1.8] text-ash"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="max-w-3xl">
              <BilingualHeading
                as="h2"
                className="font-display text-[clamp(1.45rem,2.6vw,2.1rem)] leading-[1.15] text-bone"
              >
                Why Choose AK Gold Company as Your Trusted Gold Buyer in Hyderabad?
              </BilingualHeading>
              <div className="mt-5 space-y-4 text-[0.93rem] leading-[1.9] text-ash">
                <p>
                  AK Gold Company is an independent gold buyer in Hyderabad with
                  five counters. We buy old, unused, broken and pledged gold, and
                  eligible silver, and we test and value everything at the counter
                  in front of you. We do not claim to be the best or
                  highest-paying buyer — we cannot measure that, and neither can a
                  review count. What we can do is show you exactly how the price is
                  calculated, which is the part that matters when you compare.
                </p>
              </div>
              <ul className="mt-5 space-y-3">
                {[
                  "Transparent gold testing and purity evaluation: a non-destructive test at the counter, with the reading shown to you before any price is mentioned.",
                  "Clear explanation of the valuation process: weight, purity, per-gram rate and deduction written down line by line.",
                  "Professional customer service: a staff member sits with you at the counter; no appointment and no obligation.",
                ].map((point) => (
                  <li
                    key={point.slice(0, 30)}
                    className="flex gap-3 text-[0.92rem] leading-[1.8] text-ash"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold"
                    />
                    <span>{point}</span>
                  </li>
                ))}
                <li className="flex gap-3 text-[0.92rem] leading-[1.8] text-ash">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold"
                  />
                  <span>
                    Old, used and broken gold jewellery buying: necklaces,
                    bangles, chains, rings, single earrings and bent bangles are
                    all valued on gold content. See our{" "}
                    <Link
                      href="/old-gold-buyers-hyderabad"
                      className="text-bone/85 underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold-bright"
                    >
                      old gold buyers in Hyderabad
                    </Link>{" "}
                    and{" "}
                    <Link
                      href="/broken-gold-buyers-hyderabad"
                      className="text-bone/85 underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold-bright"
                    >
                      broken gold buyers in Hyderabad
                    </Link>{" "}
                    pages, plus our{" "}
                    <Link
                      href="/gold-jewellery-buyers-hyderabad"
                      className="text-bone/85 underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold-bright"
                    >
                      gold jewellery buyers in Hyderabad
                    </Link>{" "}
                    page for karat-wise buying of coins, bangles and chains.
                  </span>
                </li>
                <li className="flex gap-3 text-[0.92rem] leading-[1.8] text-ash">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold"
                  />
                  <span>
                    Eligible silver item buying, where relevant: old silver
                    jewellery, ornaments and articles are bought on the same
                    transparent process. See{" "}
                    <Link
                      href="/services"
                      className="text-bone/85 underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold-bright"
                    >
                      our gold buying services in Hyderabad
                    </Link>
                    .
                  </span>
                </li>
                <li className="flex gap-3 text-[0.92rem] leading-[1.8] text-ash">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold"
                  />
                  <span>
                    Convenient doorstep gold-buying service: available when
                    travelling to a branch is difficult; coverage is confirmed
                    before a visit is arranged. See{" "}
                    <Link
                      href="/doorstep-gold-buying-hyderabad"
                      className="text-bone/85 underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold-bright"
                    >
                      doorstep gold buying in Hyderabad
                    </Link>
                    .
                  </span>
                </li>
                <li className="flex gap-3 text-[0.92rem] leading-[1.8] text-ash">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold"
                  />
                  <span>
                    Verified AK Gold Company branch locations: five counters in
                    Hyderabad, listed on our{" "}
                    <Link
                      href="/locations"
                      className="text-bone/85 underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold-bright"
                    >
                      locations page
                    </Link>
                    . Call before travelling to confirm the counter is open.
                  </span>
                </li>
              </ul>
              <ol className="mt-6 space-y-4">
                {[
                  {
                    title: "Walk in or request a visit",
                    copy: "Visit any of the five branches with no appointment, or call to arrange a doorstep valuation where coverage allows.",
                  },
                  {
                    title: "Weighing and purity testing",
                    copy: "Each item is weighed separately and tested in front of you. Stones and non-gold parts are removed before weighing.",
                  },
                  {
                    title: "The price, written down",
                    copy: "Weight, purity, per-gram rate and deduction are shown as a calculation before you decide anything.",
                  },
                  {
                    title: "You decide, then payment",
                    copy: "Accept and we complete the paperwork and pay the same day by cash within legal limits, or by bank transfer, UPI or cheque in your name. Decline and you take your gold home.",
                  },
                ].map((item, index) => (
                  <li key={item.title} className="glass flex gap-4 rounded-2xl p-5">
                    <span className="font-display text-[1.05rem] leading-none text-gold-bright tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span className="block text-[0.92rem] font-medium tracking-[0.01em] text-bone">
                        {item.title}
                      </span>
                      <span className="mt-1.5 block text-[0.88rem] leading-[1.8] text-ash">
                        {item.copy}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </article>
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
                <Link
                  href="/locations"
                  className="mt-2.5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-line px-5 py-3 text-[0.62rem] uppercase tracking-[0.18em] text-bone/80 transition-colors hover:border-gold/45 hover:text-gold-bright"
                >
                  Five Hyderabad branches
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-6 rounded-[1.4rem] border border-line-soft bg-veil-soft p-5">
                <p className="text-[0.55rem] uppercase tracking-[0.26em] text-gold-bright">
                  Our branches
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
        id="comparison"
        tone="soft"
        eyebrow="Verified on 8 December 2026"
        title="Gold-buying businesses in Hyderabad"
      >
        <p className="mb-8 max-w-3xl text-[0.93rem] leading-[1.9] text-ash">
          The businesses below all buy gold in Hyderabad and publish a branch or
          office in the city. Each row records what the business itself states,
          links to where we checked it, and gives the date. We have not ranked
          them, scored them, or compared what they pay — we have not tested
          their service, and no source supports a claim like that.
        </p>
        <CompetitorTable />
      </Section>

      <Section
        eyebrow="Where we fit in"
        title="How AK Gold Company serves customers in Hyderabad"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="max-w-3xl space-y-4 text-[0.93rem] leading-[1.9] text-ash lg:col-span-7">
            <p>
              AK Gold Company is a Hyderabad gold buyer with five counters —{" "}
              <Link
                href="/locations/kukatpally"
                className="text-bone/85 underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold-bright"
              >
                Kukatpally
              </Link>
              ,{" "}
              <Link
                href="/locations/chanda-nagar"
                className="text-bone/85 underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold-bright"
              >
                Chanda Nagar
              </Link>
              ,{" "}
              <Link
                href="/locations/chinthal"
                className="text-bone/85 underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold-bright"
              >
                Chinthal
              </Link>
              ,{" "}
              <Link
                href="/locations/beeramguda"
                className="text-bone/85 underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold-bright"
              >
                Beeramguda
              </Link>{" "}
              and{" "}
              <Link
                href="/locations/punjagutta"
                className="text-bone/85 underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold-bright"
              >
                Punjagutta
              </Link>
              . We are an independent local business, not part of any group, and
              we have no relationship with the companies listed above.
            </p>
            <p>
              We buy old and unused jewellery, broken pieces, coins and
              ornaments, and we help customers release pledged gold by settling
              the loan with the lender first. Weighing and purity testing happen
              at the counter in front of you, the calculation is written down
              line by line, and you can decline the offer and walk out with your
              gold. There is no appointment and no obligation.
            </p>
            <p>
              What we will not do is tell you that we are the best gold buyer in
              Hyderabad. We cannot measure that, and neither can a review count.
              What we can tell you is exactly how the price is calculated at our
              counter, which is on the{" "}
              <Link
                href="/sell-gold-hyderabad"
                className="text-bone/85 underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold-bright"
              >
                sell gold in Hyderabad
              </Link>{" "}
              . For a plain list of everything we buy, see our{" "}
              <Link
                href="/services"
                className="text-bone/85 underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold-bright"
              >
                gold buying services in Hyderabad
              </Link>{" "}
              page, along with what to bring and how payment works.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/old-gold-buyers-hyderabad"
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-[0.62rem] uppercase tracking-[0.16em] text-bone/80 transition-colors hover:border-gold/45 hover:text-gold-bright"
              >
                Old gold buying
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </Link>
              <Link
                href="/gold-rate-today-hyderabad"
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-[0.62rem] uppercase tracking-[0.16em] text-bone/80 transition-colors hover:border-gold/45 hover:text-gold-bright"
              >
                Today&apos;s gold rate
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-[0.62rem] uppercase tracking-[0.16em] text-bone/80 transition-colors hover:border-gold/45 hover:text-gold-bright"
              >
                Our services
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="glass rounded-[1.4rem] p-6">
              <p className="text-[0.55rem] uppercase tracking-[0.26em] text-gold-bright">
                What to bring
              </p>
              <ul className="mt-4 divide-y divide-line-soft border-y border-line-soft">
                {[
                  { title: "The gold", copy: "In any condition, including broken pieces and single earrings." },
                  { title: "Government photo ID", copy: "Aadhaar, PAN, voter ID or driving licence — required for every purchase." },
                  { title: "Bill or hallmark, if you have it", copy: "Speeds up verification. Not required, and it does not change the price." },
                  { title: "Bank details", copy: "For larger amounts paid by transfer rather than cash." },
                ].map((item) => (
                  <li key={item.title} className="py-4">
                    <p className="text-[0.88rem] text-bone">{item.title}</p>
                    <p className="mt-1 text-[0.8rem] leading-[1.7] text-ash">
                      {item.copy}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <FaqList
        items={faqs}
        tone="soft"
        heading="Comparing gold buyers: common questions"
      />

      <FaqList
        items={trustFaqs}
        tone="soft"
        heading="Trusted gold buying: common questions"
      />

      <CtaBand
        title="Compare us like you compare the others"
        copy="Bring your gold to any of the five branches, see the weight, the purity reading and the rate, hear the deduction in rupees, and then decide. If our offer is not the better one, sell elsewhere — we would rather be compared than assumed."
      />

      <RelatedLinks
        heading="Keep reading"
        links={[
          { href: "/services", label: "Gold buying services in Hyderabad" },
          { href: "/sell-gold-hyderabad", label: "Sell gold in Hyderabad" },
          { href: "/old-gold-buyers-hyderabad", label: "Old gold buyers in Hyderabad" },
          { href: "/gold-jewellery-buyers-hyderabad", label: "Gold jewellery buyers" },
          { href: "/broken-gold-buyers-hyderabad", label: "Broken and damaged gold" },
          { href: "/release-pledged-gold-hyderabad", label: "Release pledged gold" },
          { href: "/gold-rate-today-hyderabad", label: "Gold rate in Hyderabad today" },
          { href: "/faq", label: "All gold selling questions" },
          { href: "/locations", label: "Our five Hyderabad branches" },
        ]}
      />

      <JsonLd
        data={graph([
          webPageNode({
            path: PATH,
            title: "Trusted Gold Buyers in Hyderabad | AK Gold Company",
            description:
              "Looking for trusted gold buyers in Hyderabad? AK Gold Company offers transparent gold testing, valuation and convenient gold-buying services at verified branches and doorstep locations.",
          }),
          breadcrumbNode(crumbs),
          faqNode(allFaqs, PATH),
        ])}
      />
    </PageShell>
  );
}
