export type ContentSection = {
  h2: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: { title: string; copy: string }[];
  note?: string;
};

export type ServicePage = {
  /** Route path, e.g. "/old-gold-buyers-hyderabad". */
  slug: string;
  keyword: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  intro: string[];
  sections: ContentSection[];
  faqs: { q: string; a: string }[];
  related: { href: string; label: string }[];
  serviceType: string;
  /** Short line under the hero CTAs. */
  heroNote?: string;
};

export const serviceContent: ServicePage[] = [
  {
    slug: "/sell-gold-hyderabad",
    keyword: "sell gold in hyderabad",
    metaTitle: "Sell Gold in Hyderabad | Instant Cash at 5 Branches | AK Gold",
    metaDescription:
      "Sell gold in Hyderabad with free purity testing in front of you and a price based on today's market rate. Five branches, payment the same day.",
    h1: "Sell Gold in Hyderabad for Instant Cash",
    eyebrow: "Gold buying · Hyderabad",
    intro: [
      "If you have decided to sell gold in Hyderabad, the only things that should matter are the weight, the purity and the rate — and you should be able to see all three before you agree to anything. That is how every AK Gold Company counter works.",
      "We buy old and unused jewellery, broken pieces, coins and ornaments at our five branches in Kukatpally, Chanda Nagar, Chinthal, Beeramguda and Punjagutta. There is no appointment and no obligation: you can walk in, have your gold weighed and tested, hear the price, and leave with your gold if you do not like it.",
    ],
    sections: [
      {
        h2: "How the price of your gold is worked out",
        paragraphs: [
          "The value of any gold item comes down to one sum: weight in grams × purity × the per-gram rate for that purity. Nothing else changes the metal value — not the design, not the shop it came from, and not whether the piece is still wearable.",
          "As an example of the arithmetic only: if the rate for 22K gold were ₹1,000 per gram, 8 grams of 22K would be ₹8,000 before any deduction. We do not publish a fixed rate in page copy because the rate moves daily. You will be shown the actual rate in force at the counter on the day you visit, and the rate we quote is the rate we pay.",
          "Purity is the part most sellers are unsure about, so it is measured in front of you with a non-destructive test. A 22K ornament that has been repaired with solder, or a bangle that is hollow, can read lower than its hallmark suggests. We show you the reading before it is used in the calculation.",
        ],
        bullets: [
          "Weight: measured on a certified scale, with the reading shown to you.",
          "Purity: tested at the counter, non-destructively.",
          "Rate: the per-gram rate for that purity on that day.",
          "Deduction: stated in rupees and explained before you decide.",
        ],
      },
      {
        h2: "What we buy",
        paragraphs: [
          "We buy gold in almost every form a household in Hyderabad is likely to have. If you are unsure whether something qualifies, bring it — checking costs nothing.",
        ],
        bullets: [
          "Old and unused gold jewellery: necklaces, bangles, chains, rings, earrings, anklets.",
          "Broken and damaged gold: torn chains, single earrings, bent bangles, snapped clasps.",
          "Gold coins and bars, with or without a certificate.",
          "Gold with stones, beads, enamel or kundan work — the gold content is paid for.",
          "Ornaments that are no longer in fashion, inherited pieces and temple-style jewellery.",
          "Pledged gold, where we settle the outstanding loan with the lender first.",
        ],
      },
      {
        h2: "What we cannot buy",
        paragraphs: [
          "There are limits, and it is better to know them before you travel. We cannot buy imitation or gold-plated jewellery, items where the gold content is negligible, or anything that cannot be legally sold. Every purchase requires a government photo ID, which is a legal requirement for gold transactions, not a shop policy.",
          "We also do not buy from anyone who cannot establish that the gold is theirs to sell. If you are selling on behalf of a family member, bring their ID and a short written authorisation.",
        ],
      },
      {
        h2: "What to bring",
        bullets: [
          "The gold itself, in whatever condition it is in.",
          "A government photo ID — Aadhaar, PAN, voter ID or driving licence.",
          "The original bill or hallmark certificate if you have it. It speeds up verification but is not mandatory.",
          "PAN, where the transaction is large enough to require it under income-tax rules.",
          "A bank account or UPI details if you would prefer a transfer instead of cash.",
        ],
        note: "No bill is needed. We can verify purity without one, and most of the gold sold to us arrives without paperwork.",
      },
      {
        h2: "What happens when you visit",
        steps: [
          {
            title: "Walk in and tell us what you have",
            copy: "No appointment and no queue ticket. A staff member sits with you and looks at the items while you stay at the counter.",
          },
          {
            title: "Weighing and purity testing",
            copy: "Each item is weighed separately and tested in front of you. You will hear the weight and see the purity reading before any price is mentioned.",
          },
          {
            title: "The price, written down",
            copy: "We show the weight, purity, rate and deduction as a calculation, not a single round figure. Ask us to repeat any line — that is what it is there for.",
          },
          {
            title: "You decide, then payment",
            copy: "If you accept, we complete the paperwork and pay by cash within legal limits, or by bank transfer, UPI or cheque in your name. If you decline, you take your gold home.",
          },
        ],
      },
      {
        h2: "Payment, and the cash limit you should know about",
        paragraphs: [
          "Payment is made the same day. Small transactions are usually settled in cash. For larger amounts, cash receipts above ₹2 lakh are restricted under Section 269ST of the Income Tax Act, so we pay by bank transfer, UPI or cheque in your name.",
          "Tax rules change and their application depends on your situation, so treat this as a practical heads-up rather than advice. If your transaction is large, confirm the current threshold and any PAN requirement with your chartered accountant before you visit, and we will follow the same rule at the counter.",
        ],
      },
      {
        h2: "Why sell at a branch instead of online",
        paragraphs: [
          "Online gold buyers usually ask you to courier the jewellery before anyone values it. That means you lose sight of your gold, you accept a price you cannot negotiate, and if you disagree the return journey is on you. At a branch you keep the gold in your hand until you accept an offer, and the weighing and testing happen in front of you.",
          "The other advantage is local: if something is wrong with a transaction later, you know exactly which counter to walk back into.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need a bill to sell gold in Hyderabad?",
        a: "No. We buy gold without a bill after verifying purity. You do need a government photo ID, because identity verification is required by law for gold purchases.",
      },
      {
        q: "How much will I get for 10 grams of gold?",
        a: "10 grams of 22K gold is valued at 10 × 0.916 × the per-gram 22K rate, before any deduction. Because the rate changes daily, call the branch or check the rate page on the day you plan to visit for the current figure.",
      },
      {
        q: "Is the valuation free?",
        a: "Yes. Weighing, purity testing and the calculation are free, and there is no obligation to sell after the valuation.",
      },
      {
        q: "How long does selling gold take?",
        a: "A typical visit takes 15–30 minutes including weighing, testing, calculation and payment. Bank transfers may take a little longer to reflect in your account.",
      },
      {
        q: "Can I sell gold without a hallmark certificate?",
        a: "Yes. Hallmarking is useful evidence but not a requirement. We test the actual purity of the item, which is what the price is based on.",
      },
      {
        q: "Do you buy gold on Sundays?",
        a: "Branch timings vary, so call ahead before travelling. We would rather tell you the counter is closed than have you make the trip for nothing.",
      },
    ],
    related: [
      { href: "/old-gold-buyers-hyderabad", label: "Old gold buyers in Hyderabad" },
      { href: "/broken-gold-buyers-hyderabad", label: "Broken and damaged gold" },
      { href: "/release-pledged-gold-hyderabad", label: "Release pledged gold" },
      { href: "/gold-rate-today-hyderabad", label: "Gold rate in Hyderabad today" },
      { href: "/gold-buyers-in-hyderabad", label: "Comparing gold buyers in Hyderabad" },
      { href: "/doorstep-gold-buying-hyderabad", label: "Doorstep gold buying in Hyderabad" },
    ],
    serviceType: "Gold buying",
    heroNote: "Free valuation · No appointment · Five Hyderabad branches",
  },
  {
    slug: "/old-gold-buyers-hyderabad",
    keyword: "old gold buyers in hyderabad",
    metaTitle: "Old Gold Buyers in Hyderabad | Sell Old Jewellery for Cash",
    metaDescription:
      "Sell old gold jewellery in Hyderabad with or without a bill. Free purity check, weight shown to you, price explained line by line, payment the same day.",
    h1: "Old Gold Buyers in Hyderabad",
    eyebrow: "Old gold · Hyderabad",
    intro: [
      "Old gold is the jewellery that sits in a locker because it is out of fashion, from a different generation, or simply never worn. Its value does not depend on whether you still like it — only on how much gold it contains.",
      "We buy old gold jewellery across Hyderabad, with or without a bill, at five branches. You will see the weight, the purity reading and the per-gram rate before you are asked to decide anything.",
    ],
    sections: [
      {
        h2: "Who this service fits",
        paragraphs: [
          "This page is for inherited, worn, unwanted and no-bill jewellery: pieces you no longer wear, sets from earlier generations, and ornaments that arrive without paperwork.",
        ],
      },
      {
        h2: "What counts as old gold",
        paragraphs: [
          "\"Old gold\" is not a technical category. It is simply gold that has already been bought and worn: inherited necklaces, wedding bangles from the 1990s, a mangalsutra that is no longer worn, earrings from a previous generation, or a set that was exchanged and never melted down.",
          "We treat all of it the same way — by measuring the gold content. A 40-year-old necklace and a bangle bought last month are worth the same per gram at the same purity. Age only matters to an antique dealer; to a gold buyer, it is metal.",
        ],
      },
      {
        h2: "Do you need a bill for old gold?",
        paragraphs: [
          "No. Most old gold in Hyderabad has no bill at all — it was bought decades ago, gifted at a wedding, or inherited. We verify purity by testing the metal rather than relying on paperwork.",
          "A government photo ID is required for every purchase. If you have the original bill or a hallmark certificate, bring it: it can shorten the verification step, but it will not change the price, because the price is based on the tested purity.",
        ],
      },
      {
        h2: "How old gold is priced",
        paragraphs: [
          "The calculation is the same as for any other gold: grams × purity × today's per-gram rate for that purity, less any deduction we state upfront. Making charges, GST paid at purchase and the original design cost are not part of the metal value — no gold buyer refunds them, and any buyer who claims to is adjusting the per-gram rate to compensate.",
          "Where old gold differs is purity. Older pieces are often 22K, but repairs, soldered joints and mixed-metal clasps can pull the reading down. We test the item as it is and show you the number. If a piece reads lower than you expected, ask why — the answer is usually visible in the item itself.",
        ],
        bullets: [
          "22K old jewellery is common and is priced at 91.6% purity.",
          "18K pieces are priced at 75% purity.",
          "Stones, beads and enamel are removed from the weight before valuing the gold.",
          "Coins and bars are priced on their stated and tested purity.",
        ],
      },
      {
        h2: "Old gold, broken gold and second-hand gold — the difference",
        paragraphs: [
          "Old gold is intact but unwanted. Broken gold is damaged: a torn chain, a single earring, a bangle that has snapped. Second-hand gold usually means a piece that is still wearable and could be resold as jewellery.",
          "For pricing purposes the distinction barely matters, because we pay for metal content. It matters for one practical reason: an intact, modern piece sometimes has resale value above scrap, and a buyer who deals in second-hand jewellery may offer more for it. If you are unsure which category your item falls into, ask at the counter and we will tell you honestly whether another route would get you a better price.",
        ],
      },
      {
        h2: "What we do not buy as old gold",
        bullets: [
          "Imitation jewellery and gold-plated items.",
          "Pieces with negligible gold content, such as thin foil or gold-washed costume jewellery.",
          "Items you cannot legally sell or prove ownership of.",
          "Watches and other items where the value is in the movement rather than the gold.",
        ],
        note: "If an item is not gold but has sentimental or antique value, we will tell you rather than make an offer on it.",
      },
      {
        h2: "Preparing old gold before you visit",
        paragraphs: [
          "There is not much to prepare. Separate the pieces you want valued from the ones you want to keep, remove stones you would rather retain if they have independent value, and bring an ID. Do not clean with harsh chemicals or attempt to melt anything at home — it does not increase the value and can destroy a piece that was worth more intact.",
          "If the collection is large, call the branch first so a staff member can set aside time for the valuation instead of handling it between walk-ins.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I sell old gold without a bill in Hyderabad?",
        a: "Yes. Purity is verified by testing the metal, not by the bill. Bring a government photo ID, which is required for the purchase to be recorded.",
      },
      {
        q: "Is old gold worth less than new gold?",
        a: "Not per gram at the same purity. Age and design do not change metal value. A piece may read a lower purity because of repairs or mixed metal, and that is what affects the figure.",
      },
      {
        q: "Do you buy old gold with stones?",
        a: "Yes. The stones are removed or assessed separately and the gold content is paid for. If a stone has independent value we will say so, so you can keep it.",
      },
      {
        q: "Can I sell inherited jewellery?",
        a: "Yes, provided you can establish that it is yours to sell. If you are acting for a family member, bring their ID and a short written authorisation.",
      },
      {
        q: "Will you buy a single old earring?",
        a: "Yes. Single earrings, odd bangles and unmatched sets are bought at the same gold-content rate as complete sets.",
      },
    ],
    related: [
      { href: "/broken-gold-buyers-hyderabad", label: "Broken gold buyers" },
      { href: "/gold-jewellery-buyers-hyderabad", label: "Gold jewellery buyers" },
      { href: "/sell-gold-hyderabad", label: "Sell gold in Hyderabad" },
      { href: "/gold-buyers-in-hyderabad", label: "Compare gold buyers in Hyderabad" },
      { href: "/faq", label: "All gold selling questions" },
    ],
    serviceType: "Old gold buying",
    heroNote: "No bill needed · Free purity test · Same-day payment",
  },
  {
    slug: "/broken-gold-buyers-hyderabad",
    keyword: "broken gold buyers hyderabad",
    metaTitle: "Broken Gold Buyers in Hyderabad | Damaged Jewellery | AK Gold",
    metaDescription:
      "Broken chains, single earrings, bent bangles and damaged jewellery all have value. Get a free valuation at any of our five Hyderabad branches.",
    h1: "Broken Gold Buyers in Hyderabad",
    eyebrow: "Broken gold · Hyderabad",
    intro: [
      "A chain that has snapped is not worth less gold than a chain that has not. Damage affects what a jeweller can resell; it does not remove metal from the piece. That is the whole basis on which we buy broken gold in Hyderabad.",
      "Bring the pieces in whatever condition they are in — torn, bent, melted, missing a clasp, or a single earring whose partner was lost years ago. The valuation takes the same few minutes as any other item.",
    ],
    sections: [
      {
        h2: "Who this service fits",
        paragraphs: [
          "This page is for damaged chains, single earrings, melted gold and scrap: pieces that are torn, bent, snapped or incomplete, including workshop off-cuts and filings.",
        ],
      },
      {
        h2: "What we accept",
        bullets: [
          "Chains with broken links, missing clasps or a snapped hook.",
          "Single earrings, odd pairs and earrings with bent posts.",
          "Bangles that are bent, cracked, dented or cut.",
          "Rings with worn settings or missing stones.",
          "Necklaces with broken stringing or a damaged pendant.",
          "Melted or partially melted pieces.",
          "Off-cuts, filings and gold scrap from a jeweller's workshop.",
        ],
        paragraphs: [
          "The only things we cannot accept are items that are not actually gold, or that have so little gold content that there is nothing to value. If you are unsure, bring it — a test costs nothing and takes a minute.",
        ],
      },
      {
        h2: "Why damage does not reduce the metal value",
        paragraphs: [
          "Gold buyers pay for the metal, then send it to a refinery to be melted and refined. A broken chain and an intact chain of the same weight and purity become the same refined gold, so the buyer's cost is identical. Any buyer who offers substantially less for broken jewellery is either applying an unstated deduction or hoping you will not question it.",
          "The one legitimate difference is purity. A repair made with solder, a lead-filled bangle or a mixed-metal clasp can lower the tested purity of the item. That is a real difference in gold content, not a penalty for damage, and you should be shown the reading.",
        ],
      },
      {
        h2: "Stones, beads, enamel and kundan work",
        paragraphs: [
          "Broken pieces often still carry stones. We remove or assess them before weighing the gold: the gold content is what is paid for, and the stones are returned to you if you want them. If a stone turns out to have independent value, we will tell you so you can have it valued separately rather than losing it inside a gold price.",
          "Enamel and lac fill are treated the same way — they are not gold, so they are not paid for, but they are not used as an excuse to reduce the per-gram rate either.",
        ],
      },
      {
        h2: "Single earrings, odd bangles and unmatched sets",
        paragraphs: [
          "Losing one earring is one of the most common reasons people assume their gold is worthless. It is not. A single earring is weighed and priced exactly like a pair, because the pair was never worth double the metal — the second earring was just more gold.",
          "The same applies to a bangle from a set of four, or a pendant whose chain has gone missing. Bring the pieces you have; there is no requirement to bring a complete set.",
        ],
      },
      {
        h2: "What happens at the counter",
        steps: [
          {
            title: "Sorting",
            copy: "We separate items by type and remove stones, beads or non-gold parts with you watching.",
          },
          {
            title: "Weighing and testing",
            copy: "Each group is weighed and tested for purity. Repair solder and mixed metal show up here, not in a hidden back room.",
          },
          {
            title: "One calculation, written down",
            copy: "Weight × purity × rate, less any stated deduction. You see the arithmetic before you decide.",
          },
          {
            title: "Payment",
            copy: "Cash within legal limits, or bank transfer, UPI or cheque in your name, the same day.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is broken gold worth less than intact gold?",
        a: "Not per gram at the same tested purity. Damage does not remove metal. Purity differences from repairs or mixed metal are the only legitimate reason for a lower figure.",
      },
      {
        q: "Will you buy a gold chain with a missing clasp?",
        a: "Yes. The clasp is a small non-gold part and is simply excluded from the weight.",
      },
      {
        q: "Can I sell melted gold?",
        a: "Yes, after testing to confirm purity. Melted pieces are valued on gold content like any other item.",
      },
      {
        q: "Do you buy gold scrap from a workshop?",
        a: "Yes. Filings, off-cuts and bench scrap are bought after weighing and testing. Call ahead for larger quantities.",
      },
      {
        q: "What if the broken piece has stones in it?",
        a: "The stones are removed and the gold is valued. Stones are returned to you, and if one has independent value we will tell you.",
      },
    ],
    related: [
      { href: "/old-gold-buyers-hyderabad", label: "Old gold buyers" },
      { href: "/gold-jewellery-buyers-hyderabad", label: "Gold jewellery buyers" },
      { href: "/sell-gold-hyderabad", label: "Sell gold in Hyderabad" },
      { href: "/gold-rate-today-hyderabad", label: "Today's gold rate" },
      { href: "/gold-buyers-in-hyderabad", label: "Compare gold buyers in Hyderabad" },
    ],
    serviceType: "Broken gold buying",
    heroNote: "Torn chains · Single earrings · Bent bangles",
  },
  {
    slug: "/gold-jewellery-buyers-hyderabad",
    keyword: "gold jewellery buyers hyderabad",
    metaTitle: "Gold Jewellery Buyers in Hyderabad | Coins, Bangles, Chains",
    metaDescription:
      "We buy gold jewellery of every karat — 18K, 22K, 24K — plus coins and ornaments. See exactly how the price is calculated before you decide.",
    h1: "Gold Jewellery Buyers in Hyderabad",
    eyebrow: "Jewellery · Hyderabad",
    intro: [
      "Jewellery is where most gold in a Hyderabad household actually sits: bangles, chains, necklaces, rings, earrings, anklets and the odd coin kept aside for a wedding. We buy all of it, across every common karat, at five branches.",
      "The process is deliberately unglamorous. Weigh, test, calculate, explain. The design and the shop it came from are not part of the price; the gold content is.",
    ],
    sections: [
      {
        h2: "Who this service fits",
        paragraphs: [
          "This page is for karats, coins, bars, hallmarking, stones and antique jewellery: intact pieces where the karat, hallmark and construction decide the value.",
        ],
      },
      {
        h2: "Karat by karat: what each piece is actually worth",
        paragraphs: [
          "Karat is the proportion of pure gold in an alloy. The number matters more than any other single factor after weight, and it is the first thing to check if you are comparing offers.",
        ],
        bullets: [
          "24K (999 fineness) is effectively pure gold — usually coins and bars, rarely jewellery because it is too soft to wear.",
          "22K (916 fineness) is the standard Indian jewellery karat and is 91.6% gold. Most bangles, chains and necklaces are 22K.",
          "18K (750 fineness) is 75% gold, used for diamond-set and stone-set jewellery because the alloy is harder.",
          "14K (585 fineness) is 58.5% gold, common in imported and lightweight jewellery.",
          "Lower karats still contain gold and are valued on the gold content present, though the amount may be small.",
        ],
        note: "A 22K piece weighing 8 grams contains about 7.33 grams of pure gold. An 18K piece of the same weight contains about 6 grams. That difference, not the design, is what separates the two prices.",
      },
      {
        h2: "Ornaments, coins and bars",
        paragraphs: [
          "Ornaments are tested item by item because repairs and clasps can change the reading. Coins and bars are usually more straightforward: many carry a stated purity and weight, which we verify rather than assume. Certificated bullion is the fastest to process, but a coin without a certificate is still bought after testing.",
          "If you have a mix — say two bangles, a chain and three coins — we value them as separate groups so the calculation for each is visible instead of being blended into one number.",
        ],
      },
      {
        h2: "Hallmarking, and what it does and does not prove",
        paragraphs: [
          "A BIS hallmark with a 916 mark is good evidence that a piece was assayed at manufacture. It is not a guarantee of what the item is today: sizing, repairs, soldered joints and replacement clasps can all change the alloy in part of the piece.",
          "That is why we test rather than simply read the stamp. If your hallmark says 22K and the reading comes back slightly lower, ask which part of the item pulled it down. The answer is usually a repair or a mixed-metal component, and it should be shown to you rather than asserted.",
        ],
      },
      {
        h2: "Jewellery with stones, kundan or enamel",
        paragraphs: [
          "Stone-set jewellery is valued on the gold only. Diamonds, rubies, beads and kundan work are removed or assessed separately, and returned to you if you want them. If a stone has meaningful value, we will say so — a gold buyer is not the right buyer for a good diamond, and you should not let one disappear inside a gold price.",
          "The setting itself is usually a lower-karat alloy, which is another reason a stone-set ring can read lower than the band suggests.",
        ],
      },
      {
        h2: "Antique, temple and inherited jewellery",
        paragraphs: [
          "Temple jewellery, antique-finish pieces and heavy inherited sets are bought on gold content like everything else. Some of these pieces are worth more intact to a collector or an antique dealer than as metal, and we will tell you when that seems likely rather than quietly melting the value out of them.",
          "If a piece has religious or family significance, take a moment before selling. We will hold the valuation as long as you need, and you are never obliged to accept it.",
        ],
      },
      {
        h2: "What to expect on price",
        paragraphs: [
          "Expect the figure to be based on the buy-back rate for the purity, which is normally below the retail jewellery rate you see advertised. That gap is not a trick: the retail rate includes making charges, wastage and GST, none of which survive the moment a piece is sold back. Any buyer quoting the full retail rate is either paying above the market or adjusting something else in the calculation.",
          "Ask for the per-gram rate in writing before you agree. That single number, plus the purity reading and the weight, lets you check the arithmetic yourself.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you buy 18K gold jewellery?",
        a: "Yes. 18K is 75% gold and is valued on that content. It reads lower than 22K of the same weight because it contains less gold.",
      },
      {
        q: "Do you buy gold coins without a certificate?",
        a: "Yes, after testing to verify purity. Certified coins are faster to process but a certificate is not required.",
      },
      {
        q: "Do you buy diamond jewellery?",
        a: "We buy the gold content. Diamonds and other stones are removed and returned to you, and we will tell you if a stone appears to have independent value worth valuing separately.",
      },
      {
        q: "Can I sell only part of a set?",
        a: "Yes. Each item is valued separately, so you can sell one bangle from a set and keep the rest.",
      },
      {
        q: "Is temple jewellery bought?",
        a: "Yes, on gold content. If a piece looks like it has antique or collector value above its metal value, we will say so before you decide.",
      },
    ],
    related: [
      { href: "/old-gold-buyers-hyderabad", label: "Old gold buyers" },
      { href: "/broken-gold-buyers-hyderabad", label: "Broken gold buyers" },
      { href: "/sell-gold-hyderabad", label: "Sell gold in Hyderabad" },
      { href: "/gold-rate-today-hyderabad", label: "Gold rate today" },
      { href: "/gold-buyers-in-hyderabad", label: "Compare gold buyers in Hyderabad" },
    ],
    serviceType: "Gold jewellery buying",
    heroNote: "18K · 22K · 24K · Coins and ornaments",
  },
  {
    slug: "/release-pledged-gold-hyderabad",
    keyword: "release pledged gold hyderabad",
    metaTitle: "Release Pledged Gold in Hyderabad | Sell Pledged Jewellery",
    metaDescription:
      "Paying high interest on pledged gold? We settle the loan with your lender, then buy the gold at the current rate. One visit, no pressure.",
    h1: "Release Pledged Gold in Hyderabad",
    eyebrow: "Pledged gold · Hyderabad",
    intro: [
      "Pledged gold is the most expensive gold there is. The loan keeps accruing interest, the jewellery sits in a locker, and the amount owed can creep close to what the gold is actually worth. Selling it directly, with the loan settled in the same transaction, is often the cleanest way out.",
      "We are a gold buyer, not a lender and not a financial adviser. What we can do is explain the arithmetic, settle the outstanding amount with your bank or pawnbroker, and buy the gold at the current rate — in one visit, if the paperwork is in order.",
    ],
    sections: [
      {
        h2: "How releasing pledged gold usually works",
        paragraphs: [
          "When you pledge gold, the lender holds the jewellery against a loan. To get the gold back you have to repay the outstanding balance plus accrued interest. Most people then either keep the jewellery or sell it separately — which means finding the money to redeem it first, then negotiating a sale afterwards.",
          "The alternative is to sell the gold and let the sale settle the loan. You do not need to find the redemption amount yourself: the buyer pays the lender what is owed and pays you the difference, minus any agreed deduction. The jewellery never comes back to you, which is the point if you were going to sell it anyway.",
        ],
        steps: [
          {
            title: "Bring the pledge documents",
            copy: "The loan agreement or pledge receipt, the latest statement showing the outstanding amount, and your photo ID.",
          },
          {
            title: "We confirm the outstanding balance",
            copy: "We contact the lender with you present to confirm the exact closure figure, including interest up to the settlement date. This number decides everything else.",
          },
          {
            title: "We value the gold",
            copy: "The jewellery is released to the counter, weighed and tested in front of you, and priced at the current per-gram rate for its purity.",
          },
          {
            title: "Settlement and the balance to you",
            copy: "If the gold value covers the loan, we settle with the lender and pay you the difference. If it does not cover the loan, we will tell you before anything is signed.",
          },
        ],
      },
      {
        h2: "The arithmetic, with a hypothetical example",
        paragraphs: [
          "Suppose the outstanding loan is ₹80,000 including interest, and the pledged jewellery is valued at ₹1,00,000. The lender is paid ₹80,000, and you receive ₹20,000 less any agreed deduction. Suppose instead the jewellery is valued at ₹70,000 against an ₹80,000 loan: selling does not clear the debt, you would still owe ₹10,000, and the sale alone does not solve the problem. Knowing that before you commit is the whole point of doing the valuation first.",
          "These figures are illustrative only. Your own numbers depend on the loan, the interest accrued, the weight and the rate on the day.",
        ],
        note: "If the gold value is close to the loan amount, ask the lender for a written closure statement before you visit. Verbal balances change with each day of interest.",
      },
      {
        h2: "Documents to bring",
        bullets: [
          "The original pledge or loan agreement, or the pawn ticket.",
          "The latest statement of account showing principal, interest and the closure amount.",
          "A government photo ID matching the name on the loan.",
          "PAN, where the transaction size requires it.",
          "Bank details for the balance payment, if you prefer a transfer.",
        ],
      },
      {
        h2: "What we cannot do",
        paragraphs: [
          "We cannot negotiate with a lender on your behalf as your representative, waive interest, or lend you money to redeem the gold. We are not a bank, an NBFC or a pawnbroker, and nothing here is financial or legal advice.",
          "If the lender requires the borrower to be physically present for release, you will need to attend. If the loan is in someone else's name, bring that person or a documented authorisation — lenders rarely release gold to a third party without it.",
        ],
      },
      {
        h2: "Is selling pledged gold a good idea?",
        paragraphs: [
          "It depends on why you pledged it. If you needed short-term liquidity and now have the money, redeeming and keeping the jewellery usually costs less than selling. If the interest has been running for a long time and the jewellery is not worn, selling can be cheaper than continuing to pay for storage of something you do not use.",
          "We will show you both numbers at the counter: what redemption costs, and what the gold is worth. What you do with that comparison is your decision, and we will not push you toward a sale.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you release my gold from the bank for me?",
        a: "We can settle the outstanding amount directly with the lender as part of buying the gold, with your authorisation and with you present where the lender requires it. We cannot act as your legal representative.",
      },
      {
        q: "What if the gold is worth less than the loan?",
        a: "Then selling will not clear the debt, and you would still owe the difference. We tell you this before anything is agreed so you can decide with the full picture.",
      },
      {
        q: "Do I need the original pledge documents?",
        a: "Yes, in practice. The lender will not release gold without them, and we need the loan details to confirm the closure amount.",
      },
      {
        q: "How long does it take?",
        a: "It depends mostly on the lender. If the closure figure is confirmed in advance, the valuation and settlement can usually be completed in a single visit.",
      },
      {
        q: "Can I sell only part of the pledged jewellery?",
        a: "Some lenders allow partial release. Ask yours first; if partial release is permitted, we can value and buy the released items.",
      },
    ],
    related: [
      { href: "/sell-gold-hyderabad", label: "Sell gold in Hyderabad" },
      { href: "/old-gold-buyers-hyderabad", label: "Old gold buyers" },
      { href: "/faq", label: "Selling gold: common questions" },
      { href: "/locations", label: "Find your nearest branch" },
    ],
    serviceType: "Pledged gold release and purchase",
    heroNote: "We settle with your lender · Valuation first · No pressure",
  },
  {
    slug: "/gold-rate-today-hyderabad",
    keyword: "gold rate today hyderabad",
    metaTitle: "Gold Rate in Hyderabad: How It Is Set and Checked | AK Gold",
    metaDescription:
      "Gold rates in Hyderabad change every working day. See how 22K, 24K and 18K rates are set, why buy-back rates differ, and call or WhatsApp for today's rate.",
    h1: "Gold Rate in Hyderabad Today",
    eyebrow: "Live rate · Hyderabad",
    intro: [
      "The gold rate you see on a jewellery showroom board is a retail rate. The rate that matters when you sell is the buy-back rate for the purity of your piece. This page explains the difference, and gives you the arithmetic to check any offer you are made.",
      "Rates move every working day. Rather than print a number that will be wrong tomorrow, we publish the rate in force at each branch and show you how it is applied. Call or WhatsApp the branch for today's figure before you travel.",
    ],
    sections: [
      {
        h2: "How the Hyderabad gold rate is set",
        paragraphs: [
          "Indian gold rates are driven by the international spot price of gold, converted into rupees, plus import duty and local market adjustments. Hyderabad rates broadly track the national rate, with small differences between dealers based on stock, demand and the premium they apply.",
          "The rate is quoted per gram for a stated purity. A 22K rate is not the 24K rate minus a guess; it is the 24K rate multiplied by the purity (0.916 for 22K, 0.750 for 18K), so the two move together.",
        ],
        bullets: [
          "24K is quoted at 99.9% purity and is mostly coins and bars.",
          "22K is quoted at 91.6% and is the standard jewellery karat.",
          "18K is quoted at 75% and is common in stone-set jewellery.",
          "Per-10-gram prices are simply the per-gram price × 10.",
        ],
      },
      {
        h2: "Why the buy-back rate is lower than the showroom rate",
        paragraphs: [
          "When a jeweller sells you a bangle, the price includes the gold, making charges, wastage and GST. When you sell that bangle back, none of those extras survive: the buyer is purchasing metal that will be melted and refined. The difference between the two numbers is not a hidden penalty, it is the difference between a finished product and a raw material.",
          "A gold buyer's margin sits in that gap, and a fair buyer keeps it small and states it. This is why comparing \"today's gold rate\" headlines against a buy-back offer is misleading — the two numbers are measuring different things.",
        ],
      },
      {
        h2: "Check any offer in four steps",
        steps: [
          {
            title: "Ask for the purity reading",
            copy: "Not the hallmark, the tested reading, and the part of the item it applies to.",
          },
          {
            title: "Ask for the weight",
            copy: "In grams, per item, with stones and non-gold parts excluded.",
          },
          {
            title: "Ask for the per-gram rate",
            copy: "For that purity, on that day, in writing. This is the only rate that matters.",
          },
          {
            title: "Multiply it yourself",
            copy: "Weight × purity × rate. Compare your figure with the offer. A gap is a deduction, and you are entitled to know what it is for.",
          },
        ],
      },
      {
        h2: "What this means if you are selling",
        paragraphs: [
          "A high headline rate does not guarantee a high offer, and a lower headline rate does not mean a worse deal. The variables that change your final amount are purity, weight, the per-gram buy-back rate and the deduction. Of those, the deduction is the one most often left unexplained, so ask about it first.",
          "If you are comparing two buyers, ask both for the same four figures on the same day. That comparison takes ten minutes and is worth more than any advertised rate.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is today's gold rate in Hyderabad?",
        a: "Gold rates change every working day, so we do not publish a frozen figure in page copy. Call or WhatsApp any of our five branches for the rate in force today, quoted per gram for 22K, 24K and 18K.",
      },
      {
        q: "Is the 22K rate different from the 24K rate?",
        a: "Yes. The 22K rate is the 24K rate multiplied by 0.916, and the 18K rate is the 24K rate multiplied by 0.75, because those are the gold contents of each karat.",
      },
      {
        q: "Do you pay the showroom rate when I sell?",
        a: "No. Showroom prices include making charges, wastage and GST, which do not form part of the metal value. We pay the buy-back rate for the tested purity, and we show you the per-gram figure before you agree.",
      },
      {
        q: "Does the rate change during the day?",
        a: "It can. The rate is fixed for a transaction at the point the valuation is completed, and we tell you the figure we are applying before you decide.",
      },
      {
        q: "How do I calculate what 10 grams is worth?",
        a: "Multiply 10 by the purity factor (0.916 for 22K, 0.750 for 18K, 0.999 for 24K) and then by the per-gram rate for that karat. The calculator on this page does the same sum.",
      },
    ],
    related: [
      { href: "/sell-gold-hyderabad", label: "Sell gold in Hyderabad" },
      { href: "/old-gold-buyers-hyderabad", label: "Old gold buyers" },
      { href: "/gold-jewellery-buyers-hyderabad", label: "Gold jewellery buyers" },
      { href: "/locations", label: "Branch addresses and directions" },
    ],
    serviceType: "Gold rate information",
    heroNote: "Updated at the counter daily · 22K, 24K and 18K",
  },
];

export const getServicePage = (slug: string) =>
  serviceContent.find((page) => page.slug === slug);
