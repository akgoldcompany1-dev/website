/**
 * Single source of truth for business information (NAP).
 *
 * Everything on the website — schema, footers, branch pages, CTAs — reads from
 * this file so the phone number, addresses and branch list can never drift
 * apart again.
 *
 * OWNER ACTION (see the implementation report): the phone number below is the
 * one this rebuild has always used (+91 63008 69381). The current live
 * WordPress site publishes +91 95816 32666. Whichever number matches the Google
 * Business Profile must be set here once, then everywhere else follows.
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://akgoldcompany.com"
).replace(/\/$/, "");

export const site = {
  name: "AK Gold Company",
  shortName: "AK Gold",
  legalName: "AK Gold Company",
  tagline: "Gold Buyers in Hyderabad",
  url: SITE_URL,
  email: "siva@akgoldcompany.com",
  /** Canonical number — change here only. */
  phoneDisplay: "+91 63008 69381",
  phoneHref: "tel:+916300869381",
  phoneE164: "+916300869381",
  whatsapp: "916300869381",
  whatsappMessage:
    "Hello AK Gold Company, I would like to get my gold valued. Please share the current gold rate and process.",
  /** Opening hours are not confirmed yet — never publish invented timings. */
  hoursDisplay: "Call to confirm today's timings",
  hoursNote:
    "Timings differ by branch. Call the branch before travelling so we can confirm the counter is open.",
  addressRegion: "Telangana",
  addressCountry: "IN",
} as const;

export const waLink = (message: string = site.whatsappMessage) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

const mapsSearch = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

const mapsDirections = (destination: string) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    destination,
  )}`;

export type Branch = {
  slug: string;
  index: string;
  /** Human branch name, e.g. "Kukatpally". */
  name: string;
  /** Title used in cards and schema, e.g. "AK Gold Company — Kukatpally". */
  fullName: string;
  /** Primary area the branch is named after. */
  area: string;
  /** Localities this branch genuinely serves. */
  areas: string[];
  /** Short landmark line shown above the address. */
  badge: string;
  /** Schema.org business type used by the live Google listing. */
  category: "Jewelry Buyer" | "Gold Dealer";
  streetAddress: string;
  locality: string;
  region: string;
  pincode: string;
  /** Single-line address used by schema and maps. */
  fullAddress: string;
  phone: string;
  phoneHref: string;
  rating: number;
  reviewCount: number;
  search: string;
  directions: string;
  /** One-line reason this branch exists, used in lists. */
  summary: string;
};

export const branches: Branch[] = [
  {
    slug: "kukatpally",
    index: "01",
    name: "Kukatpally",
    fullName: "AK Gold Company — Kukatpally",
    area: "Kukatpally",
    areas: ["Kukatpally", "KPHB Colony", "Allwyn Colony", "Nizampet", "Balanagar", "Sanath Nagar"],
    badge: "Opposite ISKCON Temple",
    category: "Jewelry Buyer",
    streetAddress:
      "Opposite ISKCON Temple, Kamalaprasanna Nagar, Allwyn Colony, Kukatpally",
    locality: "Hyderabad",
    region: "Telangana",
    pincode: "500072",
    fullAddress:
      "AK Gold Company, Opposite ISKCON Temple, Kamalaprasanna Nagar, Allwyn Colony, Kukatpally, Hyderabad, Telangana 500072",
    phone: site.phoneDisplay,
    phoneHref: site.phoneHref,
    rating: 4.9,
    reviewCount: 110,
    search: mapsSearch("AK GOLD COMPANY Opposite ISKCON Temple Kukatpally Hyderabad"),
    directions: mapsDirections(
      "AK Gold Company, Opposite ISKCON Temple, Allwyn Colony, Kukatpally, Hyderabad, Telangana 500072",
    ),
    summary:
      "Our main Kukatpally counter, opposite ISKCON Temple, used most often by customers from KPHB, Nizampet and Allwyn Colony.",
  },
  {
    slug: "chanda-nagar",
    index: "02",
    name: "Chanda Nagar",
    fullName: "AK Gold Company — Chanda Nagar",
    area: "Chanda Nagar",
    areas: ["Chanda Nagar", "Miyapur", "Gangaram", "Lingampally", "Madinaguda", "Bachupally"],
    badge: "Door No. 130/1, Opposite HDFC Bank",
    category: "Gold Dealer",
    streetAddress: "Door No. 130/1, Opposite HDFC Bank, Gangaram, Chanda Nagar",
    locality: "Hyderabad",
    region: "Telangana",
    pincode: "500050",
    fullAddress:
      "AK Gold Company, Door No. 130/1, Opposite HDFC Bank, Gangaram, Chanda Nagar, Hyderabad, Telangana 500050",
    phone: site.phoneDisplay,
    phoneHref: site.phoneHref,
    rating: 5,
    reviewCount: 90,
    search: mapsSearch("AK GOLD COMPANY Door No 130/1 Opposite HDFC Bank Chanda Nagar"),
    directions: mapsDirections(
      "AK Gold Company, Door No. 130/1, Opposite HDFC Bank, Gangaram, Chanda Nagar, Hyderabad, Telangana 500050",
    ),
    summary:
      "The Miyapur-side branch, opposite HDFC Bank on the main road — convenient for Chanda Nagar, Miyapur and Lingampally.",
  },
  {
    slug: "chinthal",
    index: "03",
    name: "Chinthal",
    fullName: "AK Gold Company — Chinthal",
    area: "Chinthal",
    areas: ["Chinthal", "Quthbullapur", "Nizampet", "Bachupally", "Pragathi Nagar", "Suraram"],
    badge: "Dee Nagar, Quthbullapur",
    category: "Jewelry Buyer",
    streetAddress: "Dee Nagar, Chinthal, Quthbullapur",
    locality: "Hyderabad",
    region: "Telangana",
    pincode: "500054",
    fullAddress:
      "AK Gold Company, Dee Nagar, Chinthal, Quthbullapur, Hyderabad, Telangana 500054",
    phone: site.phoneDisplay,
    phoneHref: site.phoneHref,
    rating: 5,
    reviewCount: 0,
    search: mapsSearch("AK GOLD COMPANY Dee Nagar Chinthal Quthbullapur"),
    directions: mapsDirections(
      "AK Gold Company, Dee Nagar, Chinthal, Quthbullapur, Hyderabad, Telangana 500054",
    ),
    summary:
      "A neighbourhood counter in Dee Nagar for Chinthal and Quthbullapur, with parking directly outside.",
  },
  {
    slug: "beeramguda",
    index: "04",
    name: "Beeramguda",
    fullName: "AK Gold Company — Beeramguda",
    area: "Beeramguda",
    areas: ["Beeramguda", "Patancheru", "Ameenpur", "BHEL", "Ramachandrapuram", "Miyapur"],
    badge: "Ramchandra Reddy Nagar",
    category: "Jewelry Buyer",
    streetAddress: "Ramchandra Reddy Nagar, Beeramguda",
    locality: "Hyderabad",
    region: "Telangana",
    pincode: "502032",
    fullAddress:
      "AK Gold Company, Ramchandra Reddy Nagar, Beeramguda, Hyderabad, Telangana 502032",
    phone: site.phoneDisplay,
    phoneHref: site.phoneHref,
    rating: 5,
    reviewCount: 0,
    search: mapsSearch("AK GOLD COMPANY Ramchandra Reddy Nagar Beeramguda"),
    directions: mapsDirections(
      "AK Gold Company, Ramchandra Reddy Nagar, Beeramguda, Hyderabad, Telangana 502032",
    ),
    summary:
      "The Patancheru-side branch serving Beeramguda, Ameenpur and the BHEL township.",
  },
  {
    slug: "punjagutta",
    index: "05",
    name: "Punjagutta",
    fullName: "AK Gold Company — Punjagutta",
    area: "Punjagutta",
    areas: ["Punjagutta", "Ameerpet", "Somajiguda", "Banjara Hills", "Khairatabad", "Begumpet"],
    badge: "6-3-709, 1st Floor, Officers Colony",
    category: "Gold Dealer",
    streetAddress: "6-3-709, 1st Floor, Punjagutta Officers Colony",
    locality: "Hyderabad",
    region: "Telangana",
    pincode: "500016",
    fullAddress:
      "AK Gold Company, 6-3-709, 1st Floor, Punjagutta Officers Colony, Hyderabad, Telangana 500016",
    phone: site.phoneDisplay,
    phoneHref: site.phoneHref,
    rating: 5,
    reviewCount: 7,
    search: mapsSearch("AK GOLD COMPANY Punjagutta Officers Colony Hyderabad"),
    directions: mapsDirections(
      "AK Gold Company, 6-3-709, 1st Floor, Punjagutta Officers Colony, Hyderabad, Telangana 500016",
    ),
    summary:
      "A first-floor office in Punjagutta for customers from Ameerpet, Somajiguda and Banjara Hills who prefer a quieter counter.",
  },
];

export const locations = branches.map((branch) => ({
  index: branch.index,
  slug: branch.slug,
  title: branch.fullName,
  badge: branch.badge,
  category: branch.category,
  address: branch.streetAddress,
  region: `${branch.locality}, ${branch.region} ${branch.pincode}`,
  fullAddress: branch.fullAddress,
  pincode: branch.pincode,
  phone: branch.phone,
  phoneHref: branch.phoneHref,
  rating: branch.rating,
  count: branch.reviewCount,
  search: branch.search,
  directions: branch.directions,
}));

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/sell-gold-hyderabad", label: "Sell Gold" },
  { href: "/locations", label: "Locations" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

/** Service pages, in navigation order. */
export const servicePages = [
  {
    href: "/sell-gold-hyderabad",
    label: "Sell Gold in Hyderabad",
    short: "Sell gold",
  },
  {
    href: "/old-gold-buyers-hyderabad",
    label: "Old Gold Buyers",
    short: "Old gold",
  },
  {
    href: "/broken-gold-buyers-hyderabad",
    label: "Broken Gold Buyers",
    short: "Broken gold",
  },
  {
    href: "/gold-jewellery-buyers-hyderabad",
    label: "Gold Jewellery Buyers",
    short: "Jewellery",
  },
  {
    href: "/release-pledged-gold-hyderabad",
    label: "Release Pledged Gold",
    short: "Pledged gold",
  },
  {
    href: "/gold-rate-today-hyderabad",
    label: "Gold Rate Today",
    short: "Gold rate",
  },
  {
    href: "/silver-buyers-in-hyderabad",
    label: "Silver Buyers",
    short: "Silver",
  },
  {
    href: "/doorstep-gold-buying-hyderabad",
    label: "Doorstep Gold Buying",
    short: "Doorstep gold",
  },
  {
    href: "/doorstep-silver-buying-hyderabad",
    label: "Doorstep Silver Buying",
    short: "Doorstep silver",
  },
];

export const services = [
  {
    index: "01",
    title: "Gold Buying",
    copy: "Old, unused and second-hand gold bought at a rate based on today's market, with the weight and purity shown to you.",
    href: "/sell-gold-hyderabad",
    icon: "scale",
    image: "/images/services/gold-buying.webp",
    imageAlt:
      "Traditional Indian gold necklace, bangles and rings arranged on a beige velvet valuation tray",
  },
  {
    index: "02",
    title: "Broken Gold",
    copy: "Torn chains, single earrings, bent bangles and damaged jewellery all have the same metal value as intact pieces.",
    href: "/broken-gold-buyers-hyderabad",
    icon: "gem",
    image: "/images/services/broken-gold.webp",
    imageAlt:
      "Close-up of broken gold chains, a damaged bangle and a single gold earring on an ivory surface",
  },
  {
    index: "03",
    title: "Instant Payment",
    copy: "Cash or bank transfer the same day, with the deduction explained line by line before you agree.",
    href: "/sell-gold-hyderabad",
    icon: "banknote",
    image: "/images/services/instant-payment.webp",
    imageAlt:
      "Smartphone showing a successful payment tick mark beside gold jewellery on a premium counter",
  },
  {
    index: "04",
    title: "We Release Pledged Gold",
    copy: "We settle the outstanding loan with your lender, then value and buy the gold at the current rate.",
    href: "/release-pledged-gold-hyderabad",
    icon: "handshake",
    image: "/images/services/pledged-gold.webp",
    imageAlt:
      "Gold jewellery placed beside gold loan documents and a pen on a professional office desk",
  },
] as const;

/**
 * The silver page is its own landing page with a 3D hero, so it is presented as
 * a single wide card under the four gold services rather than squeezing a fifth
 * card into that grid.
 */
export const silverService = {
  href: "/silver-buyers-in-hyderabad",
  index: "05",
  title: "Silver Buyers",
  copy: "Silver jewellery, coins, bars, utensils and old silver articles, weighed and checked at the counter with the rate confirmed for the day.",
  image: "/images/silver/silver-balance.jpg",
  imageAlt:
    "Traditional brass weighing balance with silver bars, coins and an anklet on one pan and brass calibration weights on the other",
} as const;

export const advantages = [
  {
    title: "Free purity testing in front of you",
    copy: "Your gold is weighed and tested at the counter while you watch — nothing is taken to a back room, and nothing is tested destructively.",
  },
  {
    title: "The price is explained line by line",
    copy: "Weight, purity reading, per-gram rate and any deduction are written down before you decide. You can decline and walk out with your gold.",
  },
  {
    title: "Five branches across Hyderabad",
    copy: "Kukatpally, Chanda Nagar, Chinthal, Beeramguda and Punjagutta — so you can sell near your home instead of crossing the city.",
  },
  {
    title: "Old, broken and coin gold accepted",
    copy: "No bill, no hallmark certificate, no problem. Damaged jewellery, coins and ornaments are all valued on gold content.",
  },
  {
    title: "Payment the same day",
    copy: "Cash within legal limits, or bank transfer, UPI or cheque in your name. We tell you which method applies before you agree.",
  },
];

export const reviews = [
  {
    id: "kukatpally",
    kind: "quote" as const,
    rating: 4.9,
    count: 110,
    category: "Jewelry Buyer",
    addressRef: "Kukatpally — opposite ISKCON Temple",
    phone: site.phoneDisplay,
    quote: "Good service and best gold rate in AK Gold Company.",
  },
  {
    id: "chanda-nagar",
    kind: "quote" as const,
    rating: 5,
    count: 90,
    category: "Gold Dealer",
    addressRef: "Chanda Nagar — opposite HDFC Bank",
    phone: null as string | null,
    quote:
      "Given Cash within 5 minutes and also Got good rate which I have sold out.",
  },
  {
    id: "punjagutta",
    kind: "rating" as const,
    rating: 5,
    count: 7,
    category: "Jewelry Buyer",
    addressRef: "Punjagutta — Officers Colony",
    phone: site.phoneDisplay,
    quote: null,
  },
];

/** Primary conversion targets, used by the CTA components and the report. */
export const primaryCta = {
  call: { label: "Call the branch", href: site.phoneHref },
  whatsapp: { label: "WhatsApp us", href: waLink() },
  directions: { label: "Get directions", href: branches[0].directions },
};
