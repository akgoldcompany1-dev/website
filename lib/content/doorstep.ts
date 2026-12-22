import type { ContentSection } from "@/lib/content/services";

/**
 * Copy for the two doorstep service pages.
 *
 * Limits kept on purpose: no visit fee is stated (the counter confirms it), no
 * response time is promised, no home-visit hours are printed (branch timings
 * are confirmed by phone only), and nothing claims doorstep coverage beyond
 * what the branches can reach. Pledged gold stays at the branches because the
 * lender must release the jewellery first.
 */

export type DoorstepPage = {
  slug: string;
  keyword: string;
  metal: "gold" | "silver";
  metaTitle: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  intro: string[];
  heroNote: string;
  sections: ContentSection[];
  faqs: { q: string; a: string }[];
  related: { href: string; label: string }[];
  serviceType: string;
  formHeading: string;
  formIntro: string;
  itemOptions: string[];
};

const SHARED_SAFETY: ContentSection = {
  h2: "Safety and what to expect from a home visit",
  bullets: [
    "Arrange and confirm the visit through the phone number or WhatsApp on this page, and keep the name of the staff member you speak to.",
    "Ask to see the staff member's identity card before you let them in.",
    "The gold or silver stays with you until you accept the offer. Nothing is taken away for testing.",
    "You are never obliged to sell. If you decline, you keep your items and the staff member leaves.",
    "The payment method is agreed when the visit is arranged and is not changed after the valuation.",
    "If anything about the visit feels wrong, stop and call the branch.",
  ],
};

const SHARED_DOCS_NOTE: ContentSection = {
  h2: "What to keep ready",
  bullets: [
    "The gold or silver itself, in any condition — old, unused, broken or single pieces.",
    "A government photo ID — Aadhaar, PAN, voter ID or driving licence. It is required for every purchase to be recorded.",
    "The original bill or hallmark certificate if you have it. It speeds up verification but is not required and does not change the price.",
    "PAN, where the transaction size requires it under income-tax rules.",
    "Bank or UPI details if you would prefer a transfer instead of cash.",
  ],
  note: "No bill is needed. Purity is tested, and the tested reading is what the price is based on.",
};

export const doorstepPages: DoorstepPage[] = [
  {
    slug: "/doorstep-gold-buying-hyderabad",
    keyword: "doorstep gold buyers hyderabad",
    metal: "gold",
    metaTitle: "Doorstep Gold Buying in Hyderabad | Home Valuation | AK Gold",
    metaDescription:
      "Request a doorstep gold valuation in Hyderabad from AK Gold Company. Call or WhatsApp to confirm coverage, a time and the process. Old, broken and coin gold bought.",
    h1: "Doorstep Gold Buying in Hyderabad",
    eyebrow: "Doorstep service · Gold",
    intro: [
      "If travelling to a branch is difficult, AK Gold Company can arrange a doorstep valuation for the gold you want to sell. You request a visit by phone or WhatsApp, we confirm whether your area is covered and agree a time, and the gold is weighed, tested and valued in front of you at your home.",
      "The method is the same one used at our five counters: weight on a certified scale, a non-destructive purity test, the per-gram rate for the day and any deduction stated in rupees. You can decline the offer and keep your gold.",
    ],
    heroNote:
      "Request by phone or WhatsApp · Coverage confirmed before the visit · No obligation to sell",
    sections: [
      {
        h2: "How doorstep gold buying works",
        steps: [
          {
            title: "Call or WhatsApp to request a visit",
            copy: "Tell us what you have — old jewellery, broken pieces or coins — roughly how many grams, your area and pincode, and a day that suits you.",
          },
          {
            title: "We confirm coverage and a time",
            copy: "Doorstep visits are arranged from our nearest branch. We confirm whether your area is covered and agree the day and time. Any charge for the visit is explained before it is confirmed.",
          },
          {
            title: "Weighing and purity testing at your home",
            copy: "At the agreed time, the staff member weighs each item and checks purity in front of you. The test is non-destructive, and nothing is sent away.",
          },
          {
            title: "The price, written down",
            copy: "You see the weight, purity reading, per-gram rate and any deduction as a calculation before you decide. If you decline, you keep the gold.",
          },
          {
            title: "You decide, then payment",
            copy: "If you accept, the purchase is recorded against your government photo ID and payment is made by the method agreed when the visit was arranged — cash within legal limits, or bank transfer or UPI in your name.",
          },
        ],
      },
      {
        h2: "Which areas have doorstep gold buying",
        paragraphs: [
          "Doorstep visits are arranged from our five branches in Kukatpally, Chanda Nagar, Chinthal, Beeramguda and Punjagutta. Each branch serves the localities listed with it below. If your area is not listed, call and ask — we will tell you honestly whether a visit can be arranged from the nearest branch.",
          "We do not claim doorstep coverage in an area we cannot reach from a branch. When you request a visit, coverage is the first thing we confirm.",
        ],
      },
      {
        h2: "What gold we buy at your home",
        bullets: [
          "Old and unused gold jewellery — necklaces, bangles, chains, rings, earrings and anklets.",
          "Used and second-hand gold ornaments, in wearable condition or not.",
          "Broken and damaged gold — torn chains, single earrings, bent bangles, snapped clasps and melted pieces.",
          "Gold coins and small bars, with or without a certificate.",
          "Gold with stones, beads, enamel or kundan work — the gold content is paid for, and stones are returned to you.",
        ],
        note: "We do not buy imitation or gold-plated jewellery, or anything that cannot be legally sold. Pledged gold is not collected from home: the lender must release the jewellery first, so pledged gold is handled at a branch.",
      },
      {
        h2: "How gold is valued on a doorstep visit",
        paragraphs: [
          "The value of a gold item is weight in grams × purity × the per-gram rate for that purity, less any deduction we state upfront. Design, the shop it came from and the original making charge are not part of the metal value.",
          "Purity is measured in front of you with a non-destructive test. Repairs, solder joints and mixed-metal clasps can make a piece read lower than its hallmark suggests, so the tested reading is shown to you before it is used in the calculation.",
        ],
        bullets: [
          "Weight: measured item by item on a certified scale, with stones and non-gold parts removed first.",
          "Purity: tested at your home in front of you.",
          "Rate: the per-gram rate for that purity on that day, shown in writing.",
          "Deduction: if any amount is deducted, it is stated in rupees and explained before you decide.",
        ],
        note: "We do not publish a fixed rate in page copy because the rate moves daily. Ask for today's rate when you call, and it is confirmed again at the valuation.",
      },
      SHARED_DOCS_NOTE,
      SHARED_SAFETY,
      {
        h2: "When it is easier to visit a branch",
        paragraphs: [
          "A doorstep visit is meant for customers who cannot easily travel — due to distance, mobility, age or a large collection. If you can reach a branch, a walk-in visit is usually the quickest route: no appointment is needed, and weighing, testing and payment happen at the counter.",
          "All five branches are open to walk-ins across Kukatpally, Chanda Nagar, Chinthal, Beeramguda and Punjagutta. Call before you travel so we can confirm the counter is open and tell you the rate for the day.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I sell gold from home in Hyderabad?",
        a: "Yes. AK Gold Company accepts doorstep requests for gold you want to sell. Call or WhatsApp us with what you have and your area. We confirm whether your area is covered and agree a time, then weigh, test and value the gold in front of you at your home.",
      },
      {
        q: "How do I request a doorstep gold valuation?",
        a: "Call or WhatsApp the number on this page. Share your name, what you want to sell, the approximate weight, your area and pincode, and a day that suits you. We reply with whether a visit can be arranged, the time, and any charge for the visit.",
      },
      {
        q: "Does a doorstep visit cost anything?",
        a: "Ask when you request the visit. Any charge for the visit is explained before it is confirmed, so you can decide whether to use the branch instead. The valuation itself is free, and there is no obligation to sell.",
      },
      {
        q: "Do I need a bill for doorstep gold buying?",
        a: "No. Purity is tested at your home, so a bill or hallmark certificate is helpful but not required. A government photo ID is required, because every purchase has to be recorded against the seller.",
      },
      {
        q: "Can I sell broken or old gold at home?",
        a: "Yes. Broken chains, single earrings, bent bangles, old inherited jewellery and coins are valued the same way as at a branch — on gold content, after weighing and purity testing in front of you.",
      },
      {
        q: "Can pledged gold be collected from home?",
        a: "No. Pledged jewellery is held by your lender until the loan is settled, so pledged gold is handled at our branches, where we can confirm the closure amount with the lender and settle it as part of buying the gold.",
      },
    ],
    related: [
      { href: "/locations", label: "Our five Hyderabad branches" },
      { href: "/doorstep-silver-buying-hyderabad", label: "Doorstep silver buying" },
      { href: "/sell-gold-hyderabad", label: "Sell gold in Hyderabad" },
      { href: "/old-gold-buyers-hyderabad", label: "Old gold buyers" },
      { href: "/broken-gold-buyers-hyderabad", label: "Broken gold buyers" },
      { href: "/gold-rate-today-hyderabad", label: "Gold rate in Hyderabad today" },
    ],
    serviceType: "Doorstep gold buying",
    formHeading: "Request a doorstep gold visit",
    formIntro:
      "Share a few details and we will continue on WhatsApp. We confirm coverage and a time before any visit.",
    itemOptions: [
      "Old gold jewellery",
      "Broken or damaged gold",
      "Gold coins or bars",
      "A mix of gold items",
      "Other / not sure",
    ],
  },
  {
    slug: "/doorstep-silver-buying-hyderabad",
    keyword: "doorstep silver buyers hyderabad",
    metal: "silver",
    metaTitle: "Doorstep Silver Buying in Hyderabad | Home Valuation | AK Gold",
    metaDescription:
      "Request a doorstep silver valuation in Hyderabad from AK Gold Company for old silver jewellery, ornaments, articles, coins and bars. Call or WhatsApp to confirm coverage.",
    h1: "Doorstep Silver Buying in Hyderabad",
    eyebrow: "Doorstep service · Silver",
    intro: [
      "If carrying silver to a branch is difficult, AK Gold Company can arrange a doorstep valuation for the silver you want to sell. You request a visit by phone or WhatsApp, we confirm whether your area is covered and agree a time, and the silver is weighed, checked and valued in front of you at your home.",
      "The method is the same one used at our counters: weight item by item on a calibrated scale, a purity check at your home, the per-gram rate for the day and any deduction stated in rupees. You can decline the offer and keep your silver.",
    ],
    heroNote:
      "Request by phone or WhatsApp · Coverage confirmed before the visit · No obligation to sell",
    sections: [
      {
        h2: "How doorstep silver buying works",
        steps: [
          {
            title: "Call or WhatsApp to request a visit",
            copy: "Tell us what you have — silver jewellery, utensils, articles, coins or bars — roughly how much it weighs, your area and pincode, and a day that suits you.",
          },
          {
            title: "We confirm coverage and a time",
            copy: "Doorstep visits are arranged from our nearest branch. We confirm whether your area is covered and agree the day and time. Any charge for the visit is explained before it is confirmed.",
          },
          {
            title: "Weighing and purity checking at your home",
            copy: "At the agreed time, the staff member weighs each group of items and checks the purity in front of you. Non-silver parts are separated out and returned to you.",
          },
          {
            title: "The price, written down",
            copy: "You are shown the weight, purity, per-gram rate and any deduction as a calculation before you decide. If you decline, you keep the silver.",
          },
          {
            title: "You decide, then payment",
            copy: "If you accept, the purchase is recorded against your government photo ID and payment is made by the method agreed when the visit was arranged — cash within legal limits, or bank transfer or UPI in your name.",
          },
        ],
      },
      {
        h2: "Which areas have doorstep silver buying",
        paragraphs: [
          "Doorstep visits are arranged from our five branches in Kukatpally, Chanda Nagar, Chinthal, Beeramguda and Punjagutta. Each branch serves the localities listed with it below. If your area is not listed, call and ask — we will tell you honestly whether a visit can be arranged from the nearest branch.",
          "We do not claim doorstep coverage in an area we cannot reach from a branch. When you request a visit, coverage is the first thing we confirm.",
        ],
      },
      {
        h2: "What silver we buy at your home",
        bullets: [
          "Old silver jewellery — anklets, chains, bangles, rings, earrings and necklaces, wearable or not.",
          "Silver ornaments and pooja articles — lamps, idols, plates, tumblers, bowls and spoons.",
          "Eligible silver articles — frames, keychains, trophies and odd single pieces that are no longer used.",
          "Silver coins and gift sets, with or without a certificate or box.",
          "Silver bars, cast or minted, stamped or unstamped, checked for weight and purity at your home.",
          "Broken, tarnished and mismatched pieces, valued on silver content like any other item.",
        ],
        note: "Silver-plated items, German silver and artificial jewellery are not bought, because the silver content is too small to value. We will tell you at the visit rather than make an offer on them.",
      },
      {
        h2: "How silver is valued on a doorstep visit",
        paragraphs: [
          "Silver is bought as metal, not as a finished article. Three numbers decide the figure: the weight in grams, the purity of the metal, and the per-gram rate applied on the day. The design, the shop it came from and the making charge paid at purchase are not part of the value.",
          "Purity is checked at your home, because two pieces of the same weight can contain different amounts of silver. The rate is confirmed by the branch on the day and is written down with the calculation before you decide.",
        ],
        bullets: [
          "Fine silver (999) is 99.9% silver — usually bars and coins.",
          "Sterling silver (925) is 92.5% silver — the standard grade for jewellery and utensils.",
          "Lower grades such as 835 or 800 contain less silver and are valued accordingly.",
          "Stones, beads, glass, lac fill and steel fittings are removed before the weight is used.",
        ],
        note: "We do not print a fixed silver rate in page copy because the rate moves with the market. Ask for today's rate when you call, and it is confirmed again at the valuation.",
      },
      SHARED_DOCS_NOTE,
      SHARED_SAFETY,
      {
        h2: "When it is easier to visit a branch",
        paragraphs: [
          "A doorstep visit is meant for customers who cannot easily carry silver to a branch — due to distance, mobility, age or a large quantity. If you can reach a branch, a walk-in visit is usually the quickest route: no appointment is needed, and weighing, checking and payment happen at the counter.",
          "All five branches accept silver across Kukatpally, Chanda Nagar, Chinthal, Beeramguda and Punjagutta. Call before you travel so we can confirm the counter is open and tell you the silver rate for the day.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I sell silver from home in Hyderabad?",
        a: "Yes. AK Gold Company accepts doorstep requests for silver you want to sell. Call or WhatsApp us with what you have and your area. We confirm whether your area is covered and agree a time, then weigh, check and value the silver in front of you at your home.",
      },
      {
        q: "How do I request a doorstep silver valuation?",
        a: "Call or WhatsApp the number on this page. Share your name, what you want to sell, the approximate weight, your area and pincode, and a day that suits you. We reply with whether a visit can be arranged, the time, and any charge for the visit.",
      },
      {
        q: "Does AK Gold Company buy old silver jewellery and utensils at home?",
        a: "Yes. Silver jewellery, ornaments, utensils, pooja articles, coins and bars are all valued at the visit, each group weighed and checked separately. Silver-plated items and German silver are not bought.",
      },
      {
        q: "How is silver valued at home?",
        a: "Weight in grams × purity × the per-gram silver rate for that purity on the day, less any deduction stated in rupees. The weight and purity are checked in front of you, and the calculation is written down before you decide.",
      },
      {
        q: "Do I need a bill or certificate to sell silver at home?",
        a: "No. Purity is checked during the visit, so a bill or assay certificate is helpful but not required. A government photo ID is required, because every purchase is recorded against the seller.",
      },
      {
        q: "Does a doorstep visit cost anything?",
        a: "Ask when you request the visit. Any charge for the visit is explained before it is confirmed, so you can decide whether to use the branch instead. The valuation itself is free, and there is no obligation to sell.",
      },
    ],
    related: [
      { href: "/silver-buyers-in-hyderabad", label: "Silver buyers in Hyderabad" },
      { href: "/doorstep-gold-buying-hyderabad", label: "Doorstep gold buying" },
      { href: "/locations", label: "Our five Hyderabad branches" },
      { href: "/sell-gold-hyderabad", label: "Sell gold in Hyderabad" },
      { href: "/faq", label: "Selling questions" },
      { href: "/services", label: "All buying services" },
    ],
    serviceType: "Doorstep silver buying",
    formHeading: "Request a doorstep silver visit",
    formIntro:
      "Share a few details and we will continue on WhatsApp. We confirm coverage and a time before any visit.",
    itemOptions: [
      "Silver jewellery",
      "Silver utensils or pooja items",
      "Silver coins or bars",
      "Old silver articles",
      "A mix of silver items",
    ],
  },
];

export const getDoorstepPage = (slug: string) =>
  doorstepPages.find((page) => page.slug === slug);
