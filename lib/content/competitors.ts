/**
 * Gold-buying businesses in Hyderabad, as published by the businesses
 * themselves or by a public directory listing.
 *
 * RULES FOR THIS FILE — read before editing:
 * 1. Only add a business here after checking a citable source on the day you
 *    add it, and put that source in `source`.
 * 2. Record only what the source actually says. Never add a rating, a price,
 *    a "best" claim, a review count or an opening time that the source does
 *    not publish.
 * 3. Where a detail could not be confirmed, omit it or write "Not verified".
 *    An empty cell is safer than a guessed address.
 * 4. Nothing here implies a relationship with AK Gold Company. These are
 *    independent businesses and the page says so.
 */

/** Date every row below was last checked against its source. */
export const verifiedOn = "2026-12-08";
export const verifiedOnLabel = "8 December 2026";

export type Competitor = {
  /** Public brand name, as the business writes it. */
  name: string;
  /** Registered or corporate name, only where separately published. */
  legalName?: string;
  /** Verified Hyderabad counter or office, in the business's own words. */
  hyderabad: string;
  /** Services the business itself publishes — nothing inferred. */
  services: string;
  /** The business's own site, only where it is confirmed as theirs. */
  website?: { label: string; href: string };
  /** Where the row was checked. */
  source: { label: string; href: string };
};

export const competitors: Competitor[] = [
  {
    name: "Attica Gold Company",
    legalName: "Attica Gold Private Limited",
    hyderabad:
      "15 Hyderabad locations listed, including Miyapur (Shop F-4, SSR Complex, 500049) and A.S. Rao Nagar (LIG B-31, 500062)",
    services:
      "Buys old gold for cash; assists with release of pledged gold",
    website: { label: "atticagoldcompany.com", href: "https://www.atticagoldcompany.com/" },
    source: {
      label: "Hyderabad branch list",
      href: "https://www.atticagoldcompany.com/branches/Hyderabad",
    },
  },
  {
    name: "V-Gold",
    hyderabad:
      "Khairatabad (Plot 6-2-198/3, Siva Sai Nilayam, opposite SBI) and Kukatpally (H.No. 5-1-27/2, first floor)",
    services:
      "Buys old, broken and unused gold and coins; assists with pledged gold release. States on its site that it does not provide loans",
    website: { label: "v-gold.in", href: "https://v-gold.in/" },
    source: { label: "Branch list", href: "https://v-gold.in/locations" },
  },
  {
    name: "Aarya Gold",
    legalName: "Aarya Gold Private Limited",
    hyderabad:
      "Kukatpally (Sheri Ramulu Complex, opposite New Government Junior College), Himayat Nagar and Uppal",
    services: "Buys old gold and silver; assists with pledged gold release",
    website: { label: "aaryagold.in", href: "https://aaryagold.in/" },
    source: { label: "Contact page", href: "https://aaryagold.in/contact-us" },
  },
  {
    name: "DRU Gold Private Limited",
    legalName: "Dru Gold Pvt. Ltd.",
    hyderabad:
      "Banjara Hills (8-2-626, Sri Krishna House, Road No. 10), Narayanguda and Chanda Nagar",
    services:
      "Buys old gold and silver; assists with release of pledged gold from banks and pawnbrokers",
    website: { label: "drugold.com", href: "https://drugold.com/" },
    source: { label: "Store list", href: "https://drugold.com/" },
  },
  {
    name: "Value Gold",
    hyderabad:
      "Corporate office in Banjara Hills, with branches listed in Kukatpally, Chanda Nagar, A.S. Rao Nagar, Panjagutta and Secunderabad",
    services: "Buys gold; assists with release of pledged gold",
    website: { label: "valuegold.com", href: "https://www.valuegold.com/" },
    source: { label: "Branch addresses", href: "https://valuegold.com/contact-us" },
  },
  {
    name: "Muthoot Gold Point",
    legalName: "A unit of Muthoot Exim (P) Ltd.",
    hyderabad:
      "Kukatpally (Door No. 5-1-64/7, near Metro pillar A825), Uppal, Sainikpuri and Suncity",
    services:
      "Buys old gold; offers gold purity testing and ornament cleaning",
    website: {
      label: "muthootgoldpoint.com",
      href: "https://www.muthootgoldpoint.com/",
    },
    source: {
      label: "Corporate branch list",
      href: "https://www.muthootexim.com/goldpoint.html",
    },
  },
  {
    name: "White Gold",
    hyderabad:
      "Kukatpally (Door No. 12-6-11/4, Metro pillar A822), plus branches listed in A.S. Rao Nagar, Dilsukhnagar, Himayat Nagar, L.B. Nagar, Panjagutta and Toli Chowki",
    services:
      "Buys gold; publicly describes a pledged-gold release and loan-closure process",
    website: { label: "whitegold.money", href: "https://whitegold.money/" },
    source: {
      label: "Telangana branch locator",
      href: "https://whitegold.money/ts/branches",
    },
  },
  {
    name: "IMG Gold Buyers",
    hyderabad:
      "Dilsukhnagar (No. 4, 103/1, opposite Mega Theater) and Somajiguda/Punjagutta (6-3-668/9/7, 1st floor, Metro pillar 1112)",
    services:
      "Buys old, broken and second-hand gold; assists with pledged-gold release and loan settlement",
    website: { label: "imggoldbuyers.com", href: "https://www.imggoldbuyers.com/" },
    source: {
      label: "Hyderabad centres",
      href: "https://imggoldbuyers.com/gold-buyers-in-hyderabad",
    },
  },
  {
    name: "KMK Gold Traders",
    hyderabad:
      "Panjagutta (6-3-698/A/1, 500082) and Kukatpally (G1, Shanti Apartments, Bhagyanagar Colony, KPHB, 500072)",
    services:
      "Buys gold and silver; sells gold; assists with release of pledged gold",
    website: { label: "kmkgoldtraders.com", href: "https://www.kmkgoldtraders.com/" },
    source: {
      label: "Locations page",
      href: "https://www.kmkgoldtraders.com/about-us.php",
    },
  },
  {
    name: "MKR Gold Buyers",
    hyderabad:
      "Tarnaka, Secunderabad (12-13-89, Kaveri Queen Plaza, above the Airtel office)",
    services:
      "Buys and sells gold jewellery, coins and bars; re-pledges gold",
    website: { label: "mkrgoldbuyers.com", href: "https://mkrgoldbuyers.com/" },
    source: { label: "Contact details", href: "https://mkrgoldbuyers.com/" },
  },
  {
    name: "Cash My Gold",
    hyderabad:
      "Banjara Hills (Shop 5, Mount Banjara Complex, 8-2-630, Road No. 12, 500034), with separate listings in Ameerpet, Madhapur and Himayatnagar",
    services:
      "States that it buys broken jewellery, old coins and gold bars for cash",
    website: { label: "cashmygold.in", href: "https://cashmygold.in/" },
    source: {
      label: "Google Maps listing — Banjara Hills",
      href: "https://www.google.com/maps/place?q=place_id:ChIJDyOKuieXyzsRY1_edN8astY",
    },
  },
  {
    name: "N Gold Buyers",
    hyderabad:
      "Vengal Rao Nagar, Sanjeeva Reddy Nagar (Plot 22/C, Mothi Nagar, 500038)",
    services:
      "Directory listing categorises it as a gold and jewellery buyer",
    source: {
      label: "Google Maps listing",
      href: "https://www.google.com/maps/place?q=place_id:ChIJbeNSEGmRyzsRyM4Ch3AdhZo",
    },
  },
  {
    name: "SriStar Gold Company",
    hyderabad:
      "Kavadiguda (203 A Block, Vajra Residency, Musheerabad Main Road, Bakaram, 500080) and Mallapur, Uppal (No. 7, 5-1-121/2, HCK Complex, 500076)",
    services:
      "Buys gold and precious metals; assists with pledged gold release; rents gold jewellery",
    website: { label: "stargoldcompany.com", href: "https://www.stargoldcompany.com/" },
    source: { label: "Branch list", href: "https://stargoldcompany.com/" },
  },
  {
    name: "Maks Gold Buyer",
    hyderabad:
      "Kishanbagh, Attapur (Office 19-5-478, near R K Clinic, 500064) — listed in a business directory, not a company site",
    services:
      "Directory listing categorises it as a gold buyer and a pledged-gold release service",
    source: {
      label: "Justdial listing",
      href: "https://www.justdial.com/Hyderabad/Maks-Gold-Buyer-Near-By-R-K-Clinic-Kishanbagh/040PXX40-XX40-250705211645-K8B7_BZDET",
    },
  },
];

/**
 * Names that came up in local directories or word of mouth but could not be
 * confirmed on the day of checking. They are listed here so the page can say
 * plainly what was left out, rather than quietly implying the list is complete.
 */
export const unverifiedNames = [
  "RMD Gold Company",
  "A1 Star Gold Company",
  "Sri Laxmi Narayana",
] as const;

export const unverifiedNote =
  "RMD Gold Company and A1 Star Gold Company could not be matched to a citable Hyderabad listing, so they are not compared here. Sri Laxmi Narayana appears in Amberpet as a jeweller and goldsmith, but no source we found says it buys gold, so it is also left out. If you are one of these businesses and the details above are wrong, call us and we will correct the page.";
