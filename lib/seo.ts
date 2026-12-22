import type { Metadata } from "next";
import { SITE_URL, branches, site, type Branch } from "@/lib/site";

/**
 * 1200×630 crop of the gold bar photo. Google, WhatsApp and X all expect a
 * wide image for link previews; a 4:3 file gets cropped by their cards.
 */
export const OG_IMAGE = "/images/og-ak-gold.jpg";
const OG_IMAGE_WIDTH = 1200;
const OG_IMAGE_HEIGHT = 630;

type PageMetaInput = {
  title: string;
  description: string;
  /** Route path beginning with "/" — used for the canonical URL. */
  path: string;
  keywords?: string[];
  /** Set to false for utility pages that should stay out of the index. */
  index?: boolean;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
};

/**
 * Builds a complete metadata object: canonical, Open Graph, Twitter and
 * robots directives. Titles are used verbatim (no template suffix) so each
 * page can keep the primary keyword first.
 */
export function pageMetadata({
  title,
  description,
  path,
  keywords,
  index = true,
  image = OG_IMAGE,
  type = "website",
  publishedTime,
  modifiedTime,
}: PageMetaInput): Metadata {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;

  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    robots: index
      ? { index: true, follow: true, "max-image-preview": "large" }
      : { index: false, follow: true },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: site.name,
      locale: "en_IN",
      images: [
        {
          url: `${SITE_URL}${image}`,
          width: OG_IMAGE_WIDTH,
          height: OG_IMAGE_HEIGHT,
          alt: title,
        },
      ],
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}${image}`],
    },
  };
}

type JsonLd = Record<string, unknown>;

const postalAddress = (branch: Branch) => ({
  "@type": "PostalAddress",
  streetAddress: branch.streetAddress,
  addressLocality: branch.locality,
  addressRegion: branch.region,
  postalCode: branch.pincode,
  addressCountry: site.addressCountry,
});

/**
 * What the business is and does. Kept in one place so the Organization and
 * every LocalBusiness branch describe the same entity: a gold and silver
 * BUYER. Schema.org has no dedicated "gold buyer" type, so the honest fit is
 * Organization / LocalBusiness plus makesOffer and knowsAbout. JewelryStore is
 * deliberately NOT used: it describes a shop that sells jewellery.
 */
const KNOWS_ABOUT = [
  "Gold buying",
  "Old gold jewellery",
  "Used gold ornaments",
  "Broken gold jewellery",
  "Gold coins",
  "Silver buying",
  "Old silver jewellery",
  "Silver ornaments and articles",
  "Doorstep gold and silver buying",
];

const OFFERS = [
  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Old and used gold jewellery buying" } },
  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Broken gold jewellery buying" } },
  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Gold coin buying" } },
  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Pledged gold release and purchase" } },
  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Old silver jewellery, ornaments and article buying" } },
  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Doorstep gold buying" } },
  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Doorstep silver buying" } },
];

/** Organization node shared by every page. */
export function organizationNode(): JsonLd {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: site.name,
    alternateName: ["AK Gold", "AK Gold Buyers", "AK Gold Company Hyderabad"],
    url: `${SITE_URL}/`,
    telephone: site.phoneE164,
    email: site.email,
    image: `${SITE_URL}${OG_IMAGE}`,
    logo: `${SITE_URL}/brand/ak-gold-lockup.png`,
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, UPI, Bank transfer",
    description:
      "AK Gold Company is a gold and silver buying company in Hyderabad, Telangana. It buys old, used and broken gold jewellery, gold coins, old silver jewellery, silver ornaments and eligible silver articles from customers at five branches and by doorstep service. It is a buying business, not a jewellery retailer or a lender.",
    address: postalAddress(branches[0]),
    areaServed: [
      { "@type": "City", name: "Hyderabad" },
      { "@type": "AdministrativeArea", name: "Telangana" },
    ],
    knowsAbout: KNOWS_ABOUT,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.phoneE164,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["en", "te", "hi"],
    },
    subOrganization: branches.map((branch) => ({
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/locations/${branch.slug}#store`,
      name: branch.fullName,
      url: `${SITE_URL}/locations/${branch.slug}`,
      telephone: branch.phoneHref.replace("tel:", ""),
      address: postalAddress(branch),
      areaServed: branch.areas.map((area) => ({ "@type": "Place", name: area })),
    })),
    makesOffer: OFFERS,
  };
}

export function websiteNode(): JsonLd {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    // name is what Google uses for the site name in search results;
    // alternateName covers the shorter forms customers type.
    name: site.name,
    alternateName: ["AK Gold", "AK Gold Buyers", "AK Gold Company Hyderabad"],
    description:
      "AK Gold Company buys old, broken and pledged gold and old silver at five branches in Hyderabad, with free purity testing and same-day payment.",
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en-IN",
  };
}

export function webPageNode({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}): JsonLd {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en-IN",
  };
}

export function breadcrumbNode(
  crumbs: { name: string; path: string }[],
): JsonLd {
  return {
    "@type": "BreadcrumbList",
    "@id": `${SITE_URL}${crumbs[crumbs.length - 1].path}#breadcrumb`,
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${SITE_URL}${crumb.path === "/" ? "" : crumb.path}`,
    })),
  };
}

export function serviceNode({
  name,
  description,
  path,
  serviceType,
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}): JsonLd {
  return {
    "@type": "Service",
    "@id": `${SITE_URL}${path}#service`,
    name,
    serviceType,
    description,
    url: `${SITE_URL}${path}`,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: [
      { "@type": "City", name: "Hyderabad" },
      { "@type": "AdministrativeArea", name: "Telangana" },
    ],
    availableChannel: {
      "@type": "ServiceChannel",
      servicePhone: {
        "@type": "ContactPoint",
        telephone: site.phoneE164,
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["en", "te", "hi"],
      },
    },
  };
}

export function branchNode(branch: Branch): JsonLd {
  return {
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/locations/${branch.slug}#store`,
    name: branch.fullName,
    description: branch.summary,
    url: `${SITE_URL}/locations/${branch.slug}`,
    telephone: branch.phoneHref.replace("tel:", ""),
    parentOrganization: { "@id": `${SITE_URL}/#organization` },
    address: postalAddress(branch),
    // Google Maps link for this exact address — no coordinates are stored, so
    // nothing here is guessed. Opening hours are also not published because
    // they are confirmed by phone only.
    hasMap: branch.search,
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, UPI, Bank transfer",
    knowsAbout: KNOWS_ABOUT,
    areaServed: branch.areas.map((area) => ({ "@type": "Place", name: area })),
    makesOffer: OFFERS,
  };
}

export function faqNode(
  faqs: { q: string; a: string }[],
  path: string,
): JsonLd {
  return {
    "@type": "FAQPage",
    "@id": `${SITE_URL}${path}#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

export function articleNode({
  title,
  description,
  path,
  published,
  modified,
}: {
  title: string;
  description: string;
  path: string;
  published: string;
  modified: string;
}): JsonLd {
  return {
    "@type": "Article",
    "@id": `${SITE_URL}${path}#article`,
    headline: title,
    description,
    url: `${SITE_URL}${path}`,
    datePublished: published,
    dateModified: modified,
    inLanguage: "en-IN",
    image: `${SITE_URL}${OG_IMAGE}`,
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: { "@id": `${SITE_URL}${path}#webpage` },
  };
}

/** Wraps nodes into a single @graph document. */
export function graph(nodes: JsonLd[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
