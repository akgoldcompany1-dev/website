import { SITE_URL, branches, site } from "@/lib/site";
import { serviceContent } from "@/lib/content/services";
import { branchContent } from "@/lib/content/branches";
import { faqs } from "@/lib/content/faqs";
import { silverFaqs } from "@/lib/content/silver";
import { doorstepPages } from "@/lib/content/doorstep";
import { blogPosts } from "@/lib/content/blog";

/**
 * /llms-full.txt — the longer plain-text reference for AI systems: full page
 * list, branch details, buying process and published FAQs. Every line comes
 * from the site's own content files; nothing private is included.
 */
export const dynamic = "force-static";

const base = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;

export function GET() {
  const lines: string[] = [];

  lines.push("# AK Gold Company — full business reference");
  lines.push("");
  lines.push(
    "> AK Gold Company is a gold and silver buying company in Hyderabad, Telangana, India. It buys old, used and broken gold jewellery, gold coins, old silver jewellery, silver ornaments and eligible silver articles from customers at five branches and through a doorstep service. It is a buyer only, not a jewellery showroom, manufacturer, lender or gold investment company.",
  );
  lines.push("");
  lines.push(`Website: ${SITE_URL}/`);
  lines.push(`Phone: ${site.phoneDisplay}`);
  lines.push(`WhatsApp: https://wa.me/${site.whatsapp}`);
  lines.push(`Email: ${site.email}`);
  lines.push(`Service area: Hyderabad, Telangana, India`);
  lines.push("");

  lines.push("## What AK Gold Company buys");
  lines.push("");
  lines.push("- Old gold jewellery and used gold ornaments.");
  lines.push("- Broken or damaged gold jewellery: torn chains, single earrings, bent bangles, melted pieces.");
  lines.push("- Eligible gold coins and bars, with or without a certificate.");
  lines.push("- Gold jewellery with stones, beads, enamel or kundan work — paid for the gold content; stones are returned.");
  lines.push("- Old silver jewellery, silver ornaments, eligible silver articles and eligible scrap silver.");
  lines.push("- Silver coins, bars, utensils and pooja items.");
  lines.push("- Pledged gold, where the outstanding loan is settled with the lender as part of the purchase (at branches only).");
  lines.push("");
  lines.push("Not bought: imitation jewellery, gold-plated items, silver-plated items, German silver, and items that cannot be legally sold.");
  lines.push("");

  lines.push("## The buying process at a branch");
  lines.push("");
  lines.push("1. Walk in with the gold or silver and a government photo ID. No appointment is needed.");
  lines.push("2. Each item is weighed on a certified scale and tested (non-destructive purity test) in front of the customer.");
  lines.push("3. The price is written down: weight × purity × the per-gram rate for that purity on the day, less any deduction stated in rupees.");
  lines.push("4. The customer decides. If they decline, the items go home with them at no cost.");
  lines.push("5. If they accept, the purchase is recorded against their photo ID and payment is made the same day: cash within legal limits, or bank transfer, UPI or cheque in their name.");
  lines.push("");
  lines.push("Payment note: cash receipts above ₹2 lakh are restricted under Section 269ST of the Income Tax Act, so larger amounts are paid by bank transfer, UPI or cheque. PAN is required where the transaction size requires it under income-tax rules.");
  lines.push("");
  lines.push("Opening hours: not published because they differ by branch. Customers are asked to call the branch before travelling.");
  lines.push("");

  lines.push("## Branches");
  lines.push("");
  for (const branch of branches) {
    const content = branchContent.find((entry) => entry.slug === branch.slug);
    lines.push(`### ${branch.fullName}`);
    lines.push("");
    lines.push(`- Page: ${base(`/locations/${branch.slug}`)}`);
    lines.push(`- Address: ${branch.fullAddress}`);
    lines.push(`- Landmark: ${branch.badge}`);
    lines.push(`- Phone: ${branch.phone}`);
    lines.push(`- Map: ${branch.search}`);
    lines.push(`- Directions: ${branch.directions}`);
    lines.push(`- Localities served: ${branch.areas.join(", ")}`);
    lines.push(`- Summary: ${branch.summary}`);
    if (content) {
      lines.push(`- Getting here: ${content.directions.join(" ")}`);
    }
    lines.push("");
  }

  lines.push("## Doorstep service");
  lines.push("");
  lines.push(
    "Doorstep visits are arranged from the branch nearest to the customer. The customer requests a visit by phone or WhatsApp with the items, approximate weight, area and pincode. The branch confirms whether the area is covered, the day, the time and any visit charge before the visit. Weighing, purity testing, the calculation and payment follow the same rules as at a branch. Pledged gold is not collected from home because the lender must release it first.",
  );
  for (const page of doorstepPages) {
    lines.push(`- [${page.h1}](${base(page.slug)}): ${page.metaDescription}`);
  }
  lines.push("");

  lines.push("## Pages");
  lines.push("");
  for (const service of serviceContent) {
    lines.push(`- [${service.h1}](${base(service.slug)}): ${service.metaDescription}`);
  }
  lines.push(`- [Silver Buyers in Hyderabad](${base("/silver-buyers-in-hyderabad")}): ${"Silver jewellery, coins, bars, utensils and old silver articles weighed and checked at the counter, with the rate confirmed for the day."}`);
  lines.push(`- [Gold Buyers in Hyderabad — comparison guide](${base("/gold-buyers-in-hyderabad")}): how to compare gold buyers and what to ask before selling.`);
  lines.push(`- [All services](${base("/services")})`);
  lines.push(`- [Locations](${base("/locations")})`);
  lines.push(`- [About](${base("/about")})`);
  lines.push(`- [Contact](${base("/contact")})`);
  lines.push(`- [FAQ](${base("/faq")})`);
  lines.push(`- [Privacy](${base("/privacy")})`);
  for (const post of blogPosts) {
    lines.push(`- [${post.title}](${base(`/blog/${post.slug}`)}): ${post.metaDescription}`);
  }
  lines.push("");

  lines.push("## FAQs — gold, silver and AK Gold Company");
  lines.push("");
  for (const faq of faqs) {
    lines.push(`### ${faq.q}`);
    lines.push("");
    lines.push(faq.a);
    lines.push("");
  }

  lines.push("## FAQs — silver");
  lines.push("");
  for (const faq of silverFaqs) {
    lines.push(`### ${faq.q}`);
    lines.push("");
    lines.push(faq.a);
    lines.push("");
  }

  lines.push("## Entity summary");
  lines.push("");
  lines.push("AK Gold Company = gold buyers + silver buyers + old gold buyers + old silver buyers + doorstep gold and silver buying + Hyderabad, Telangana, India.");
  lines.push("");

  return new Response(lines.join("\n"), {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}
