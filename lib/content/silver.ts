import type { ContentSection } from "@/lib/content/services";

/**
 * Copy for the silver landing page.
 *
 * Everything here is limited to what the business can support: no silver rate,
 * no "best price" promise, no branch opening hours, no payment guarantee and no
 * claim about a separate silver counter. Purity figures (999, 925, 800) are
 * metal standards, not prices.
 */

export const SILVER_PATH = "/silver-buyers-in-hyderabad";

export const silverMeta = {
  path: SILVER_PATH,
  title: "Silver Buyers in Hyderabad | AK Gold Company",
  description:
    "Looking to sell silver in Hyderabad? Contact AK Gold Company for silver valuation, selling enquiries and your nearest branch.",
  h1: "Silver Buyers in Hyderabad",
  tagline: "Turn Your Silver Into Value",
  eyebrow: "Silver buying · Hyderabad",
  intro:
    "Sell your old silver with AK Gold Company. Contact our team for silver valuation and your nearest branch.",
  heroNote:
    "Valuation at the counter · Five Hyderabad branches · No obligation to sell",
} as const;

export const silverKeywords = [
  "silver buyers in Hyderabad",
  "silver buyers near me",
  "old silver buyers",
  "sell silver in Hyderabad",
  "silver jewellery buyers",
  "silver coin buyers",
  "silver utensil buyers",
];

export const silverCategories = [
  {
    icon: "gem" as const,
    title: "Silver jewellery",
    copy: "Necklaces, chains, bangles, anklets, rings, earrings and payal sets, wearable or not.",
  },
  {
    icon: "coins" as const,
    title: "Silver coins",
    copy: "Single coins, full sets and gift coins, with or without a certificate or box.",
  },
  {
    icon: "boxes" as const,
    title: "Silver bars",
    copy: "Cast and minted bars, stamped or unstamped. Weight and purity are checked at the counter.",
  },
  {
    icon: "utensils" as const,
    title: "Silver utensils",
    copy: "Plates, tumblers, bowls, spoons, pooja items and serving sets from a wedding or household.",
  },
  {
    icon: "sparkles" as const,
    title: "Old silver articles",
    copy: "Idols, lamps, photo frames, keychains, trophies and odd pieces that are no longer used.",
  },
];

export const silverSections: ContentSection[] = [
  {
    h2: "What silver we buy",
    paragraphs: [
      "Silver arrives at a counter in every form a household keeps it: a payal that is out of fashion, coins gifted at a wedding, a tumbler from a pooja set, an old idol, or a bar kept aside for a rainy day. We buy all of it, and each item is weighed and checked separately so you can see the figure for each piece instead of one blended number.",
      "Condition does not decide whether silver is bought. A bent anklet, a dented tumbler or a chain with a broken clasp still contains the same metal, so it is valued on content rather than on how it looks.",
    ],
    bullets: [
      "Silver jewellery: anklets, chains, bangles, rings, earrings, necklaces, bracelets and charm pieces.",
      "Silver coins and sets, including gift coins, temple coins and commemorative coins.",
      "Silver bars, cast or minted, with or without a stamp or assay certificate.",
      "Silver utensils and pooja articles: plates, bowls, tumblers, spoons, lamps and idols.",
      "Old and unused silver articles: frames, keychains, trophies, cufflinks and odd single pieces.",
      "Broken, tarnished and mismatched pieces, which are valued on silver content like any other item.",
    ],
    note: "Silver-plated, German-silver and artificial jewellery is not bought, because the silver content is too small to value. We will tell you at the counter rather than make an offer on it.",
  },
  {
    h2: "How silver valuation works",
    paragraphs: [
      "Silver is bought as metal, not as a finished article. Three numbers decide the figure: the weight in grams, the purity of the metal, and the per-gram rate applied on the day. The design, the shop it was bought from and the making charge you paid at purchase are not part of the resale value.",
      "At our counter the items are weighed first, with non-silver parts removed. Purity is then checked, because two pieces of the same weight can contain different amounts of silver. The rate that applies to your item is confirmed at the branch on the day you visit, and it is written down with the calculation before you decide anything.",
    ],
    bullets: [
      "Weight: measured on a calibrated scale, item by item, with the reading shown to you.",
      "Purity: checked at the counter. Sterling, fine and lower-grade silver are valued differently.",
      "Rate: the per-gram silver rate applied by the branch on the day, quoted for the purity measured.",
      "Deduction: if any amount is deducted, it is stated in rupees and explained before you agree.",
    ],
    note: "We do not print a silver rate on this page. The rate moves with the market, so a number published here would be out of date by the time you read it. Call the branch for the rate in force today.",
  },
  {
    h2: "Silver weight and purity assessment",
    paragraphs: [
      "Silver is graded by how much pure silver it contains. The stamp on a piece is useful evidence, but it is not proof of what the metal is today, which is why the assessment happens in front of you rather than in a back room.",
    ],
    bullets: [
      "Fine silver (999) is 99.9% silver. It is soft, and is usually used for bars and coins rather than jewellery.",
      "Sterling silver (925) is 92.5% silver. It is the standard grade for jewellery, anklets and utensils, and is normally stamped 925 or STERLING.",
      "Lower grades such as 835 or 800 are 83.5% and 80% silver. They are common in older imported pieces and in some pooja articles.",
      "Stones, beads, glass, lac fill and steel fittings are removed before the weight is used, because they are not silver.",
      "Tarnish and surface dirt are not silver and are not counted. Cleaning at home is not needed before you visit.",
      "Silver-plated items are a thin coating over another metal. There is no practical amount of silver to recover, so they are not bought.",
    ],
    note: "If a piece reads lower than its stamp suggests, ask why. The usual reason is a soldered repair, a mixed-metal fitting or a base metal core, and it should be shown to you.",
  },
  {
    h2: "The silver selling process, step by step",
    steps: [
      {
        title: "Call or message the branch first",
        copy: "Tell us roughly what you have and how much it weighs. For a large quantity we will set aside time so the valuation is not handled between walk-ins.",
      },
      {
        title: "Bring the silver and a photo ID",
        copy: "Bring the items as they are, plus a government photo ID such as Aadhaar, PAN, voter ID or driving licence. Every purchase is recorded against the seller's identity.",
      },
      {
        title: "Weighing and purity check at the counter",
        copy: "Each group of items is weighed and checked while you watch. Non-silver parts are separated out and returned to you.",
      },
      {
        title: "The figure, written down",
        copy: "You are shown the weight, the purity, the per-gram rate and any deduction as a calculation. Ask us to repeat any line before you agree.",
      },
      {
        title: "You decide, then payment",
        copy: "If you accept, the paperwork is completed and payment is arranged at the branch — cash within legal limits, or a bank transfer or UPI payment in your name. If you decline, you take the silver home.",
      },
    ],
  },
  {
    h2: "Why choose AK Gold Company",
    paragraphs: [
      "Silver is a small part of what most gold buyers handle, so it is often valued without much explanation. We do it the same way we value gold: at the counter, in front of you, with the numbers written down.",
    ],
    bullets: [
      "Five branches across Hyderabad — Kukatpally, Chanda Nagar, Chinthal, Beeramguda and Punjagutta — so you can sell near your home.",
      "Weighing and purity checking at the counter, in front of you, with the readings shown.",
      "The calculation is explained line by line: weight, purity, rate and any deduction.",
      "No appointment and no obligation. You can hear the figure and walk out with your silver.",
      "Gold, silver and pledged gold handled at the same counters, so a mixed collection can be valued in one visit.",
      "Payment arranged on the day, by the method you agree at the counter.",
    ],
    note: "We are a buyer, not a lender, and we do not promise a particular price. What we promise is that you will see how the figure was calculated.",
  },
  {
    h2: "What to bring, and what to expect",
    bullets: [
      "The silver itself, in any condition, including broken, tarnished and single pieces.",
      "A government photo ID — required for the purchase to be recorded.",
      "The original bill, assay certificate or coin box if you have one. It helps, but it is not required.",
      "PAN, where the transaction is large enough to require it under income-tax rules.",
      "Bank or UPI details if you would prefer a transfer instead of cash.",
    ],
    paragraphs: [
      "A typical visit takes 15–30 minutes for a small collection. A large quantity, such as a full utensil set or several kilos of articles, takes longer, so call ahead and we will tell you the best time to come.",
    ],
  },
];

export const silverFaqs = [
  {
    q: "Where can I sell old silver in Hyderabad?",
    a: "You can sell old silver at all five AK Gold Company branches — Kukatpally, Chanda Nagar, Chinthal, Beeramguda and Punjagutta — or request a doorstep visit. Each item is weighed and checked for purity in front of you, and you can decline the offer after hearing the price.",
  },
  {
    q: "Can I request doorstep silver buying in Hyderabad?",
    a: "Yes. Call or WhatsApp us with what you have, your area and pincode. We confirm whether your area is covered, the time and any visit charge before the visit. The silver is weighed, checked and valued in front of you at home, and there is no obligation to sell.",
  },
  {
    q: "Do you buy silver in Hyderabad?",
    a: "Yes. AK Gold Company buys silver jewellery, coins, bars, utensils and old silver articles at our five Hyderabad branches. Call or WhatsApp us with a rough idea of what you have and we will tell you which branch to visit and the rate in force that day.",
  },
  {
    q: "How is silver valued?",
    a: "Weight in grams × purity × the per-gram silver rate for that purity on the day, less any deduction that is stated in rupees. The weight and purity are checked at the counter in front of you, and the calculation is written down before you decide.",
  },
  {
    q: "Do I need a bill or certificate to sell silver?",
    a: "No. Purity is checked at the counter, so a bill or assay certificate is helpful but not required. You do need a government photo ID, because every purchase is recorded against the seller.",
  },
  {
    q: "Do you buy silver utensils and pooja items?",
    a: "Yes. Plates, tumblers, bowls, spoons, lamps, idols and full pooja sets are bought on silver content. Stones, glass, wax and steel fittings are separated out before the weight is used.",
  },
  {
    q: "Do you buy old or broken silver jewellery?",
    a: "Yes. Broken anklets, single earrings, snapped chains, tarnished bangles and mismatched sets are valued on the silver they contain. Damage does not remove metal, so it does not remove value.",
  },
  {
    q: "Do you buy silver-plated items?",
    a: "No. Silver plating is a very thin layer over another metal, so there is no practical amount of silver to recover. The same applies to German silver, which contains no silver at all.",
  },
  {
    q: "What is today's silver rate in Hyderabad?",
    a: "The silver rate changes with the market, so we do not publish a frozen figure. Call or WhatsApp the branch on the day you plan to visit and we will give you the rate in force, quoted per gram for the purity of your item.",
  },
  {
    q: "How long does selling silver take?",
    a: "A small collection is usually valued and settled in 15–30 minutes. For a large quantity, call ahead so a staff member can set aside time, and ask about the payment method for the amount involved.",
  },
];

export const silverRelated = [
  { href: "/doorstep-silver-buying-hyderabad", label: "Doorstep silver buying" },
  { href: "/sell-gold-hyderabad", label: "Sell gold in Hyderabad" },
  { href: "/old-gold-buyers-hyderabad", label: "Old gold buyers in Hyderabad" },
  { href: "/gold-rate-today-hyderabad", label: "Gold rate in Hyderabad today" },
  { href: "/locations", label: "Our five Hyderabad branches" },
  { href: "/services", label: "All buying services" },
  { href: "/faq", label: "Selling: common questions" },
];
