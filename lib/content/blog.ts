export type BlogSection = {
  h2: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: { title: string; copy: string }[];
  note?: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  keyword: string;
  excerpt: string;
  published: string;
  modified: string;
  readingTime: string;
  intro: string[];
  sections: BlogSection[];
  takeaways: string[];
  faqs: { q: string; a: string }[];
  related: { href: string; label: string }[];
  image: { src: string; alt: string };
};

export const blogPosts: BlogPost[] = [
  {
    slug: "selling-gold-without-bill-hyderabad",
    title: "Selling Gold in Hyderabad Without a Bill: What Buyers Actually Check",
    metaTitle: "Selling Gold Without a Bill in Hyderabad | What Buyers Check",
    metaDescription:
      "No bill for your gold? Here is what a Hyderabad gold buyer actually checks, what identity you need, and what a missing bill does and does not change.",
    keyword: "sell gold without bill in hyderabad",
    excerpt:
      "Most gold sold in Hyderabad has no bill at all. Here is what a buyer actually checks instead — and the one document you cannot skip.",
    published: "2026-12-01",
    modified: "2026-12-05",
    readingTime: "6 min read",
    intro: [
      "Somewhere in most Hyderabad households there is a pouch of gold with no paperwork: bangles from a wedding in the 1990s, a chain bought at a local shop that has since closed, coins given as a blessing. When the time comes to sell, the first worry is usually the same — can I sell gold without a bill?",
      "The short answer is yes. A bill is not what establishes the value of gold. The metal does that. But there are things a buyer checks, and knowing them in advance makes the visit shorter and the conversation easier.",
    ],
    sections: [
      {
        h2: "A bill is evidence, not value",
        paragraphs: [
          "A purchase bill tells a buyer what a shop claimed about an item on a particular day. It does not prove that the item in front of them today is the same gold, and it does not survive repairs, resizing or the addition of a clasp. That is why no serious buyer prices gold from a bill.",
          "What a bill is genuinely useful for is speed. If the bill names a karat and a weight that match what the counter measures, the conversation is shorter. If it does not match, the measurement wins. Either way, the price comes from the metal.",
        ],
      },
      {
        h2: "What a buyer checks instead",
        steps: [
          {
            title: "Weight",
            copy: "Measured on a certified scale, item by item, with stones and non-gold parts removed first. Ask to see the reading.",
          },
          {
            title: "Purity",
            copy: "Tested non-destructively at the counter. On older jewellery, repairs and soldered joints often read lower than the original karat.",
          },
          {
            title: "Ownership and identity",
            copy: "A government photo ID is recorded for every purchase. This is a legal requirement, not shop policy.",
          },
          {
            title: "The rate",
            copy: "The per-gram buy-back rate for that purity on that day. This is the number to compare between buyers.",
          },
        ],
      },
      {
        h2: "The document you cannot skip",
        paragraphs: [
          "A government photo ID — Aadhaar, PAN, voter ID or driving licence — is required for the purchase to be recorded. This applies whether or not you have a bill, and it applies at every legitimate buyer in the city.",
          "If you are selling on behalf of a family member, bring their ID and a short written authorisation. A buyer who accepts gold with no identification at all is taking a risk that eventually becomes your problem, because there is no record that the transaction was yours.",
        ],
        note: "PAN is required where the transaction size requires it under income-tax rules. If you are selling a large amount, confirm the current threshold with your CA before the visit.",
      },
      {
        h2: "What a missing bill does change",
        paragraphs: [
          "Two practical things. First, purity verification takes slightly longer, because nothing can be assumed from paperwork. Second, if the item is a recent purchase and you were counting on the bill to prove a higher karat, the tested reading may disagree with what you were told at purchase — particularly with jewellery that has been repaired.",
          "What it does not change is the rate. A buyer who offers less specifically because there is no bill is applying a deduction for paperwork that has no bearing on the metal. Ask what the deduction is for, in rupees.",
        ],
      },
      {
        h2: "Selling inherited gold",
        paragraphs: [
          "Inherited jewellery is the most common no-bill case, and it comes with a second question: whose gold is it? If the jewellery passed to you, you can sell it. If it belongs to a parent or spouse and you are handling the sale, bring their ID and a brief authorisation.",
          "If the pieces have family or antique value beyond the metal, take a moment before selling. A gold buyer pays for gold; an antique dealer or a jeweller who resells intact pieces may pay more for something that should not be melted. A straightforward buyer will tell you when that seems likely.",
        ],
      },
      {
        h2: "A short checklist before you go",
        bullets: [
          "Separate what you want to sell from what you want to keep.",
          "Remove nothing and clean nothing aggressively — it does not help.",
          "Bring a government photo ID.",
          "Bring the bill or hallmark certificate if you have one, but do not delay the visit for it.",
          "Ask for the weight, purity reading, per-gram rate and deduction before you agree.",
        ],
      },
    ],
    takeaways: [
      "A bill is not required to sell gold in Hyderabad, and it does not set the price.",
      "A government photo ID is required for every gold purchase, by law.",
      "Purity is tested, not read off paperwork; repairs can lower the reading.",
      "A deduction applied solely because there is no bill deserves a question.",
    ],
    faqs: [
      {
        q: "Can I sell gold without any documents at all?",
        a: "No. A government photo ID is required for the purchase record. The gold itself needs no paperwork.",
      },
      {
        q: "Will I get a lower price without a bill?",
        a: "The rate is based on tested purity and weight, not on paperwork. If a buyer offers less specifically because there is no bill, ask for the deduction in rupees.",
      },
      {
        q: "Can I sell gold that was gifted to me?",
        a: "Yes, with your photo ID. If you are selling on someone else's behalf, bring their ID and a short written authorisation.",
      },
    ],
    related: [
      { href: "/sell-gold-hyderabad", label: "Sell gold in Hyderabad" },
      { href: "/old-gold-buyers-hyderabad", label: "Old gold buyers" },
      { href: "/faq", label: "All selling questions" },
    ],
    image: {
      src: "/images/gold-chain.jpg",
      alt: "Gold chain and jewellery without paperwork being checked at a counter",
    },
  },
  {
    slug: "why-gold-buyers-deduct-making-charges",
    title: "Why Gold Buyers Deduct Making Charges",
    metaTitle: "Why Gold Buyers Deduct Making Charges | Hyderabad Guide",
    metaDescription:
      "Why the offer is lower than the showroom rate: making charges, wastage, melting loss and purity readings explained without the sales talk.",
    keyword: "why do gold buyers deduct making charges",
    excerpt:
      "The gap between what you paid and what you are offered is not a trick. Here is exactly what sits inside it.",
    published: "2026-12-02",
    modified: "2026-12-05",
    readingTime: "7 min read",
    intro: [
      "You bought a bangle for a certain price. Five years later a gold buyer offers noticeably less than today's showroom rate for the same weight. It feels like being cheated, and nobody at the counter explains why.",
      "The explanation is not flattering to the jewellery industry, but it is simple: most of what you paid was never gold.",
    ],
    sections: [
      {
        h2: "What you paid for, line by line",
        paragraphs: [
          "A jewellery bill usually contains four things: the gold value, making charges, wastage, and GST. Only the first is metal.",
        ],
        bullets: [
          "Gold value: weight × purity × the day's rate. This is the part that survives a resale.",
          "Making charges: the labour and design cost, often 8–20% of the gold value, higher for intricate pieces.",
          "Wastage: a percentage added to cover metal lost during manufacture, common in Indian retail.",
          "GST: tax on the whole invoice, which is not refunded when you sell to a buyer.",
        ],
      },
      {
        h2: "Why none of that comes back",
        paragraphs: [
          "When you sell, the buyer is not buying a bangle. They are buying metal that will be melted and refined, then sold on as bullion or made into something new. The labour that shaped your bangle disappears the moment it enters the crucible, and nobody pays for labour twice.",
          "This is not unique to gold. A car's insurance value is not its showroom price, and a tailor's stitching is not refunded when you resell a shirt. Gold feels different because the metal retains value, which makes the non-metal portion of the original price suddenly visible.",
        ],
      },
      {
        h2: "Where the \"deduction\" actually comes from",
        paragraphs: [
          "There are three legitimate reasons an offer is below the arithmetic of weight × purity × retail rate, and one illegitimate one.",
        ],
        steps: [
          {
            title: "Buy-back rate, not retail rate",
            copy: "The rate for selling gold is lower than the rate for buying jewellery. That spread is the buyer's margin and the cost of refining. It should be quoted to you as a per-gram figure.",
          },
          {
            title: "Actual purity below the hallmark",
            copy: "Solder at joints, mixed-metal clasps and rhodium plating can pull the tested reading below 916. This is a real difference in gold content.",
          },
          {
            title: "Non-gold weight",
            copy: "Stones, beads, enamel, lac fill and springs are removed before weighing. A 10-gram necklace may contain 8.5 grams of gold.",
          },
          {
            title: "An unexplained round figure",
            copy: "If the offer is simply lower with no per-gram rate and no stated deduction, that is where to push. Ask for the calculation in rupees.",
          },
        ],
      },
      {
        h2: "Melting loss, and why it should not hit you twice",
        paragraphs: [
          "Refining gold always loses a small amount — a fraction of a percent is normal, and a buyer who sends metal to a refinery absorbs it. Some buyers add a separate \"melting loss\" deduction on top of a below-market rate, which is charging for the same thing twice.",
          "The honest structure is one spread applied to the per-gram rate. If you are shown a rate and then a second deduction for melting, ask what the rate already accounts for.",
        ],
      },
      {
        h2: "How to check an offer in one minute",
        paragraphs: [
          "Ask for four numbers: the weight in grams, the tested purity, the per-gram rate for that purity, and the total deduction in rupees. Multiply the first three and subtract the fourth. If the answer matches the offer, the arithmetic is honest even if you dislike the number.",
          "Then compare that per-gram rate with another buyer on the same day. Rates differ by a few rupees between dealers; they do not differ by 20%. A large gap usually means a different purity reading or a hidden deduction, not a better deal.",
        ],
        note: "We show this calculation at the counter, in writing, before any agreement. If a buyer will not write it down, that is the answer to your question.",
      },
      {
        h2: "What you can do to get a better figure",
        bullets: [
          "Sell items separately so a low-purity repaired piece does not drag down a clean one.",
          "Remove stones you want to keep before the valuation.",
          "Compare two buyers on the same day using the same four numbers.",
          "Sell coins and bars separately from jewellery — their purity is more consistent.",
          "Ask whether an intact, modern piece might fetch more from a jeweller who resells it.",
        ],
      },
    ],
    takeaways: [
      "Making charges, wastage and GST are retail costs that are not recoverable on resale.",
      "A legitimate offer is a per-gram buy-back rate plus a stated deduction, not a round number.",
      "Stones and non-gold parts are removed before weighing; that is not a deduction.",
      "Two buyers on the same day should be within a few rupees per gram, not 20%.",
    ],
    faqs: [
      {
        q: "Is it normal to lose money when selling gold jewellery?",
        a: "Yes, on the making charges, wastage and GST you paid at purchase. The metal value itself is recovered at the rate in force when you sell.",
      },
      {
        q: "What is a fair deduction when selling gold?",
        a: "There is no single percentage. Ask for the per-gram buy-back rate and any deduction in rupees, then compare that rate with another buyer on the same day.",
      },
      {
        q: "Should I be charged for melting loss separately?",
        a: "The buyer's refining cost is normally inside the spread between retail and buy-back rates. A second separate melting deduction deserves a question.",
      },
    ],
    related: [
      { href: "/sell-gold-hyderabad", label: "Sell gold in Hyderabad" },
      { href: "/old-gold-buyers-hyderabad", label: "Old gold buyers in Hyderabad" },
      { href: "/broken-gold-buyers-hyderabad", label: "Broken gold buyers" },
      { href: "/gold-buyers-in-hyderabad", label: "Compare gold buyers in Hyderabad" },
      { href: "/locations/kukatpally", label: "AK Gold Company — Kukatpally branch" },
      { href: "/gold-rate-today-hyderabad", label: "How the gold rate works" },
      { href: "/gold-jewellery-buyers-hyderabad", label: "Gold jewellery buyers" },
    ],
    image: {
      src: "/images/molten-gold.jpg",
      alt: "Molten gold in a crucible showing the refining stage of gold buying",
    },
  },
  {
    slug: "how-much-for-10-grams-of-gold-hyderabad",
    title: "How Much Will I Get for 10 Grams of Gold in Hyderabad?",
    metaTitle: "How Much for 10 Grams of Gold in Hyderabad | Worked Example",
    metaDescription:
      "A worked calculation for 10 grams of 22K and 18K gold in Hyderabad, the four numbers that decide your price, and how to check any offer.",
    keyword: "how much will i get for 10 grams of gold in hyderabad",
    excerpt:
      "Ten grams is the most common amount people ask about. Here is the arithmetic, with sample rates clearly labelled as examples.",
    published: "2026-12-03",
    modified: "2026-12-05",
    readingTime: "5 min read",
    intro: [
      "\"How much will I get for 10 grams?\" is the question every gold buyer in Hyderabad hears several times a day. The honest answer is that it depends on four numbers, and three of them are not the rate you saw on a news ticker.",
      "This is the calculation, worked through with sample figures so you can repeat it with today's actual rate.",
    ],
    sections: [
      {
        h2: "The four numbers that decide the price",
        bullets: [
          "Weight: 10 grams, measured on a certified scale after stones and non-gold parts are removed.",
          "Purity: the tested karat. 22K is 91.6% gold, 18K is 75%, 24K is 99.9%.",
          "Per-gram rate: the buy-back rate for that purity on that day, not the showroom rate.",
          "Deduction: any amount the buyer removes, stated in rupees before you agree.",
        ],
      },
      {
        h2: "A worked example — sample rates only",
        paragraphs: [
          "The figures below are illustrative and are not today's Hyderabad rate. The method is what matters; substitute the rate you are actually quoted.",
          "Assume a buy-back rate of ₹X per gram for 24K. At 22K, the per-gram figure is X × 0.916. For 10 grams of 22K, the gold value is 10 × 0.916 × X, which is 9.16X. In other words, 10 grams of 22K contains 9.16 grams of pure gold, and that is what you are paid for.",
          "For 18K, the same 10 grams contains 7.5 grams of pure gold, so the value is 7.5X — roughly 18% less than the 22K figure at the same 24K rate. Two pieces of identical weight can therefore differ substantially in price purely because of karat.",
        ],
        note: "This is why \"10 grams\" alone cannot be priced. Anyone who quotes a figure without asking about purity is guessing, or quoting the best case.",
      },
      {
        h2: "What reduces the figure",
        paragraphs: [
          "Stones, beads and enamel are removed before weighing, so a 10-gram necklace with a stone pendant may have less than 10 grams of gold. Solder at joints can lower the tested purity of an older piece. And the buy-back rate itself sits below the retail jewellery rate, because retail includes making charges and GST that do not survive a resale.",
          "None of these are penalties for damage. They are measurements of how much gold is actually there.",
        ],
      },
      {
        h2: "Checking the offer yourself",
        steps: [
          {
            title: "Write down the weight",
            copy: "Ask for it in grams per item, not a rounded total.",
          },
          {
            title: "Write down the purity reading",
            copy: "The tested reading, and which part of the item it applies to.",
          },
          {
            title: "Write down the per-gram rate",
            copy: "For that purity, on that day.",
          },
          {
            title: "Do the multiplication",
            copy: "Weight × purity × rate, then subtract the stated deduction. Compare the result with what you are offered.",
          },
        ],
      },
      {
        h2: "Should you sell 10 grams as one lot or separately?",
        paragraphs: [
          "If all ten grams are the same purity and condition, it makes no difference. If they are mixed — a 22K chain plus an 18K pendant plus a coin — ask for them to be valued separately. A single blended figure hides which item dragged the average down and makes the offer impossible to check.",
          "Selling in one visit is simpler; selling item by item is more transparent. At our counters you get both: each item is weighed and tested on its own, then totalled into one payment.",
        ],
      },
    ],
    takeaways: [
      "10 grams of 22K contains 9.16 grams of pure gold; 10 grams of 18K contains 7.5 grams.",
      "The rate that matters is the buy-back rate for the tested purity, not the showroom rate.",
      "Stones and non-gold parts are removed before weighing.",
      "Mix-purity lots should be valued item by item, not as one blended figure.",
    ],
    faqs: [
      {
        q: "How much is 10 grams of 22K gold worth today?",
        a: "10 × 0.916 × the per-gram 22K buy-back rate for the day. Because the rate changes daily and varies slightly between buyers, ask the branch for the current figure rather than relying on a published headline.",
      },
      {
        q: "Is 10 grams of 18K worth the same as 10 grams of 22K?",
        a: "No. 18K is 75% gold against 22K's 91.6%, so at the same 24K rate the 18K lot is worth roughly 18% less.",
      },
      {
        q: "Do you buy exactly 10 grams?",
        a: "Any weight is accepted, from a single gram upwards. There is no minimum.",
      },
    ],
    related: [
      { href: "/gold-rate-today-hyderabad", label: "Gold rate in Hyderabad" },
      { href: "/sell-gold-hyderabad", label: "Sell gold in Hyderabad" },
      { href: "/gold-jewellery-buyers-hyderabad", label: "Karat and jewellery buying" },
      { href: "/gold-buyers-in-hyderabad", label: "Compare gold buyers in Hyderabad" },
    ],
    image: {
      src: "/images/gold-bars.jpg",
      alt: "Gold bars and a scale used to illustrate a 10 gram valuation",
    },
  },
  {
    slug: "old-gold-vs-broken-gold-price-per-gram",
    title: "Old Gold vs Broken Gold: What Each Is Actually Worth Per Gram",
    metaTitle: "Old Gold vs Broken Gold Price Per Gram | Hyderabad Guide",
    metaDescription:
      "Old gold and broken gold are priced the same per gram at the same purity. What actually changes the figure — and when an intact piece is worth more.",
    keyword: "old gold price per gram hyderabad",
    excerpt:
      "Age and damage do not change the metal. Purity, weight and one exception do — here is the honest breakdown.",
    published: "2026-12-04",
    modified: "2026-12-05",
    readingTime: "5 min read",
    intro: [
      "Two people walk into the same gold buyer. One has a bangle from 1994, still wearable. The other has a bangle that snapped last month. Both weigh the same and both are 22K. They should be paid the same, and at a fair counter they are.",
      "The words \"old\" and \"broken\" describe history, not value. What follows is what actually moves the number.",
    ],
    sections: [
      {
        h2: "The rule: metal, not history",
        paragraphs: [
          "Gold buyers purchase metal that will be refined. An intact necklace and a torn necklace of identical weight and purity become identical refined gold. Age adds nothing to a crucible, and neither does damage subtract anything.",
          "This is why the first question at a counter should be about purity and weight, not about the condition of the piece. A buyer who starts with \"broken pieces get a lower rate\" is either misinformed or preparing a deduction.",
        ],
      },
      {
        h2: "What does change the figure",
        bullets: [
          "Purity: repairs with solder, mixed-metal clasps and plating can push a tested reading below the hallmark.",
          "Non-gold weight: stones, beads, enamel, lac and springs are removed before weighing.",
          "Weight: measured per item; hollow or filled jewellery can be lighter than it looks.",
          "Rate: the per-gram buy-back rate on the day, which moves with the market.",
        ],
      },
      {
        h2: "The one exception: an intact piece with resale value",
        paragraphs: [
          "There is a real scenario where old gold is worth more than its metal: an intact, modern piece that a jeweller could resell as jewellery rather than melt. A lightweight designer chain bought two years ago may still be sellable as a chain, and a jeweller who resells it can pay above scrap because they earn a retail margin rather than a refining margin.",
          "A gold buyer cannot pay that premium, because the buyer's exit is the refinery. If your item is intact, recent and in a design people still want, it is worth asking a jeweller who resells second-hand pieces what they would offer before you accept a metal price.",
        ],
      },
      {
        h2: "Old gold: what to expect",
        paragraphs: [
          "Old gold is usually 22K, and older pieces often contain repairs that a modern XRF reading will catch. A 40-year-old necklace that has been restrung twice may read slightly under 916 at the clasp. That is a genuine reduction in gold content, and you should be shown the reading and told which part caused it.",
          "Age can also mean the piece is an antique. If it looks like a collector's item — heavy temple work, unusual construction, a maker's mark — mention it before valuation. Melting it destroys value that no gold price reflects.",
        ],
      },
      {
        h2: "Broken gold: what to expect",
        paragraphs: [
          "Broken pieces are the easiest to price honestly, because there is no resale argument to muddy the conversation. Weight, purity, rate, deduction. Single earrings, torn chains and bent bangles are all bought on that basis.",
          "The only thing to remove beforehand is anything that is not gold: a stone you want to keep, a bead strand, a watch movement. Bring the rest as it is; cleaning and polishing change nothing.",
        ],
      },
      {
        h2: "A quick comparison table",
        bullets: [
          "Same weight, same purity, intact vs broken: same price per gram.",
          "Intact modern piece, resale demand: possibly more from a jeweller, not from a gold buyer.",
          "Older piece with repairs: lower tested purity at the repair, so slightly lower total.",
          "Piece with stones: lower gold weight, stones returned to you.",
        ],
      },
    ],
    takeaways: [
      "Old and broken gold are priced the same at equal weight and tested purity.",
      "Purity readings, not condition, explain most differences in offers.",
      "An intact modern piece may be worth more to a jeweller who resells it.",
      "Antique or temple pieces should be flagged before valuation, not after.",
    ],
    faqs: [
      {
        q: "Is broken gold worth less per gram?",
        a: "No, at the same tested purity. The metal value does not change because a chain snapped.",
      },
      {
        q: "Is old gold worth less than new gold?",
        a: "Not because of age. It may read a lower purity because of repairs or mixed metal, which is a real difference in gold content.",
      },
      {
        q: "Should I sell an antique piece to a gold buyer?",
        a: "Only if you are sure its value is in the metal. Antique and temple pieces can be worth more intact to a collector or jeweller, and a gold buyer will normally melt them.",
      },
    ],
    related: [
      { href: "/old-gold-buyers-hyderabad", label: "Old gold buyers in Hyderabad" },
      { href: "/broken-gold-buyers-hyderabad", label: "Broken gold buyers" },
      { href: "/gold-jewellery-buyers-hyderabad", label: "Gold jewellery buyers" },
      { href: "/gold-buyers-in-hyderabad", label: "Compare gold buyers in Hyderabad" },
    ],
    image: {
      src: "/images/gold-chain.jpg",
      alt: "Old and broken gold chains compared before valuation",
    },
  },
  {
    slug: "selling-gold-documents-cash-limits-hyderabad",
    title: "Selling Gold in Hyderabad: Documents, Cash Limits and Paperwork",
    metaTitle: "Documents & Cash Limits When Selling Gold in Hyderabad",
    metaDescription:
      "Which ID you need, whether PAN applies, and why large gold sales cannot be paid fully in cash. A practical paperwork guide for Hyderabad sellers.",
    keyword: "cash limit for selling gold in india",
    excerpt:
      "The paperwork is short, but two rules catch people out at the counter. Here is what to bring and what to expect.",
    published: "2026-12-05",
    modified: "2026-12-05",
    readingTime: "6 min read",
    intro: [
      "Selling gold is not a heavily regulated process for the seller, but it is not paperwork-free either. Two rules matter in practice: identification, and the limit on cash receipts. Both are frequently misunderstood, and both are easy to prepare for.",
      "This is a practical guide, not tax advice. Rules change and their application depends on your situation, so confirm anything time-sensitive with your chartered accountant.",
    ],
    sections: [
      {
        h2: "Identification: the one non-negotiable",
        paragraphs: [
          "Every legitimate gold purchase in India records who the gold came from. In practice that means a government photo ID: Aadhaar, PAN, voter ID or driving licence. Without it, a buyer cannot complete a compliant purchase, and you should be cautious of any buyer who offers to skip this step.",
          "If the gold belongs to a family member and you are handling the sale, bring their ID and a short signed authorisation. This is normal and routinely accepted.",
        ],
      },
      {
        h2: "PAN: when it applies",
        paragraphs: [
          "PAN is required for transactions above the threshold set under income-tax rules, and for certain high-value cash transactions. The threshold is not something to guess at, and it is not the same as the cash payment limit discussed below.",
          "If you are selling a large quantity, ask your CA whether PAN applies to your transaction before you visit, and bring it if there is any doubt. A missing PAN can turn a single visit into two.",
        ],
      },
      {
        h2: "The cash limit, explained simply",
        paragraphs: [
          "Section 269ST of the Income Tax Act restricts cash receipts of ₹2 lakh or more from a single person in a single day, or in respect of a single transaction. A buyer cannot lawfully hand over a large cash sum, which is why legitimate buyers switch to bank transfer, UPI or cheque in your name for bigger sales.",
          "This is not a buyer trying to avoid paying you. It is the reason a large sale is paid into your account rather than counted out at the counter. Bring your bank details, and check that the account name matches your ID.",
        ],
        note: "Thresholds and their application can change. Confirm the current rule with your CA, and we will apply the same rule at the counter.",
      },
      {
        h2: "What the paperwork at the counter involves",
        steps: [
          {
            title: "Identity record",
            copy: "Your ID details are recorded against the purchase, as required for gold transactions.",
          },
          {
            title: "Item description",
            copy: "A short description of what was sold — type, approximate weight and tested purity.",
          },
          {
            title: "The calculation",
            copy: "Weight, purity, per-gram rate and deduction, written down. Ask for a copy.",
          },
          {
            title: "Payment record",
            copy: "Cash, transfer, UPI or cheque, with the method noted. Keep the record; it is your proof of sale.",
          },
        ],
      },
      {
        h2: "What you do not need",
        bullets: [
          "The original purchase bill — useful, not required.",
          "A hallmark certificate — helpful, not required.",
          "A valuation certificate from a third party.",
          "An appointment or prior registration.",
        ],
      },
      {
        h2: "Keeping your own record",
        paragraphs: [
          "Keep the sale record with your bank statement or cash receipt. If the gold was inherited and there is family disagreement later, a documented sale is far easier to explain than a verbal one.",
          "If you sell several items across different visits, keep each calculation slip. Comparing them later is also the simplest way to see how the rate moved and whether the deduction you were quoted stayed consistent.",
        ],
      },
    ],
    takeaways: [
      "A government photo ID is required for every gold purchase.",
      "PAN applies above income-tax thresholds; confirm your case with a CA.",
      "Cash receipts of ₹2 lakh or more are restricted, so large sales are paid by transfer.",
      "Ask for the written calculation and keep it with your payment record.",
    ],
    faqs: [
      {
        q: "Can I be paid in cash for a large gold sale?",
        a: "Cash receipts of ₹2 lakh or more are restricted under Section 269ST, so larger amounts are paid by bank transfer, UPI or cheque in your name. Confirm the current threshold with your CA.",
      },
      {
        q: "Do I need PAN to sell gold?",
        a: "PAN is required above certain thresholds. For a large sale, confirm with your CA and bring it if there is any doubt.",
      },
      {
        q: "Will the sale be reported?",
        a: "Gold purchases are recorded with the seller's identity as required by law. Specific reporting thresholds are a tax matter — ask your CA about your own situation.",
      },
    ],
    related: [
      { href: "/sell-gold-hyderabad", label: "Sell gold in Hyderabad" },
      { href: "/faq", label: "Selling gold: all questions" },
      { href: "/release-pledged-gold-hyderabad", label: "Pledged gold release" },
    ],
    image: {
      src: "/images/gold-bars.jpg",
      alt: "Gold and identity documents on a counter during a gold sale",
    },
  },
];

export const getBlogPost = (slug: string) =>
  blogPosts.find((post) => post.slug === slug);
