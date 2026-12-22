import { SITE_URL, branches, site } from "@/lib/site";
import { serviceContent } from "@/lib/content/services";
import { branchContent } from "@/lib/content/branches";
import { blogPosts } from "@/lib/content/blog";

/**
 * /llms.txt — a plain-text summary of the business for AI answer engines.
 *
 * Built from the same data files as the website, so a branch address, phone
 * number or service page can never drift between the site and this file.
 * It publishes only what is already public on the site: no internal notes, no
 * customer data.
 */
export const dynamic = "force-static";

const base = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;

export function GET() {
  const lines: string[] = [];

  lines.push("# AK Gold Company");
  lines.push("");
  lines.push(
    "> AK Gold Company is a gold and silver buying company in Hyderabad, Telangana, India. It buys old, used and broken gold jewellery, gold coins, old silver jewellery, silver ornaments and eligible silver articles from customers at five branches and through a doorstep service. It is a buyer only, not a jewellery showroom, manufacturer, lender or gold investment company.",
  );
  lines.push("");

  lines.push("## What we buy");
  lines.push("");
  lines.push(
    "- Gold: old gold jewellery, used gold ornaments, broken or damaged gold jewellery, eligible gold coins and bars, gold items with stones (gold content only).",
  );
  lines.push(
    "- Silver: old silver jewellery, silver ornaments, eligible silver articles, eligible scrap silver, silver coins, bars, utensils and pooja items.",
  );
  lines.push(
    "- Pledged gold: handled at branches. The outstanding loan is settled with the lender as part of buying the gold.",
  );
  lines.push(
    "- Not bought: imitation jewellery, gold-plated items, silver-plated items, German silver, and anything that cannot be legally sold.",
  );
  lines.push("");

  lines.push("## Branches");
  lines.push("");
  for (const branch of branches) {
    lines.push(
      `- [${branch.fullName}](${base(`/locations/${branch.slug}`)}): ${branch.fullAddress}. Phone: ${branch.phone}. Serves: ${branch.areas.join(", ")}.`,
    );
  }
  lines.push("");

  lines.push("## Doorstep service");
  lines.push("");
  lines.push(
    `- [Doorstep gold buying in Hyderabad](${base("/doorstep-gold-buying-hyderabad")}): request a home valuation by phone or WhatsApp. Coverage, time and any visit charge are confirmed before the visit.`,
  );
  lines.push(
    `- [Doorstep silver buying in Hyderabad](${base("/doorstep-silver-buying-hyderabad")}): request a home valuation for old silver jewellery, ornaments, articles, coins and bars.`,
  );
  lines.push("");

  lines.push("## Key pages");
  lines.push("");
  for (const service of serviceContent) {
    lines.push(`- [${service.h1}](${base(service.slug)}): ${service.metaDescription}`);
  }
  lines.push(`- [Silver buyers in Hyderabad](${base("/silver-buyers-in-hyderabad")}): how AK Gold Company buys silver and how silver is valued.`);
  lines.push(`- [All services](${base("/services")}): every gold and silver buying service.`);
  lines.push(`- [Locations](${base("/locations")}): addresses, pincodes, landmarks and directions for all five branches.`);
  lines.push(`- [FAQ](${base("/faq")}): questions on price, purity, documents, doorstep service and payment.`);
  lines.push(`- [About](${base("/about")}): who AK Gold Company is and how it works.`);
  lines.push(`- [Contact](${base("/contact")}): phone, WhatsApp, email and branch addresses.`);
  lines.push(`- [Gold selling guides](${base("/blog")}): worked examples and explanations.`);
  lines.push("");

  lines.push("## Fast facts");
  lines.push("");
  lines.push("- Price formula: weight in grams × purity × the per-gram rate for that purity on the day, less any deduction stated upfront.");
  lines.push("- Purity is tested at the counter with a non-destructive test; the reading is shown to the customer.");
  lines.push("- No bill or hallmark certificate is required. A government photo ID is required for every purchase.");
  lines.push("- Valuation is free and there is no obligation to sell.");
  lines.push("- Payment: cash within legal limits, or bank transfer, UPI or cheque in the seller's name, the same day at a branch.");
  lines.push("- Opening hours are not published because they differ by branch; customers are asked to call first.");
  lines.push("");

  lines.push("## Contact");
  lines.push("");
  lines.push(`- Website: ${SITE_URL}/`);
  lines.push(`- Phone: ${site.phoneDisplay} (${site.phoneHref})`);
  lines.push(`- WhatsApp: https://wa.me/${site.whatsapp}`);
  lines.push(`- Email: ${site.email}`);
  lines.push(`- Service area: Hyderabad, Telangana, India`);
  lines.push("");
  lines.push(`## Optional`);
  lines.push("");
  lines.push(`- [Full business details for AI systems](${base("/llms-full.txt")}): process, branch details, FAQs and page list.`);
  lines.push("");

  return new Response(lines.join("\n"), {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}
