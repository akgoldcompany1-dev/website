#!/usr/bin/env node
/**
 * AK Gold Company — production validation.
 *
 * Usage:
 *   node indexing/validate-production.mjs https://akgoldcompany.com
 *   node indexing/validate-production.mjs http://127.0.0.1:3000   (local build)
 *
 * Checks: sitemap, all 28 URLs, canonical, robots meta, JSON-LD, H1,
 * robots.txt, 404, 410, branch and legacy redirects, and (live only)
 * HTTP -> HTTPS and WWW -> non-WWW redirects.
 * Exit code 0 = all checks passed. Exit code 1 = one or more checks failed.
 */

const BASE = (process.argv[2] || "https://akgoldcompany.com").replace(/\/+$/, "");
const ORIGIN = new URL(BASE).origin;
const LOCAL = /^http:\/\/(127\.0\.0\.1|localhost)(:|\/|$)/.test(BASE);
const CANONICAL_HOST = "https://akgoldcompany.com";

const ROUTES = [
  "/",
  "/services",
  "/sell-gold-hyderabad",
  "/gold-buyers-in-hyderabad",
  "/old-gold-buyers-hyderabad",
  "/broken-gold-buyers-hyderabad",
  "/gold-jewellery-buyers-hyderabad",
  "/release-pledged-gold-hyderabad",
  "/gold-rate-today-hyderabad",
  "/silver-buyers-in-hyderabad",
  "/doorstep-gold-buying-hyderabad",
  "/doorstep-silver-buying-hyderabad",
  "/locations",
  "/faq",
  "/about",
  "/contact",
  "/blog",
  "/privacy",
  "/locations/kukatpally",
  "/locations/chanda-nagar",
  "/locations/chinthal",
  "/locations/beeramguda",
  "/locations/punjagutta",
  "/blog/selling-gold-without-bill-hyderabad",
  "/blog/why-gold-buyers-deduct-making-charges",
  "/blog/how-much-for-10-grams-of-gold-hyderabad",
  "/blog/old-gold-vs-broken-gold-price-per-gram",
  "/blog/selling-gold-documents-cash-limits-hyderabad",
];

const BRANCHES = ["kukatpally", "chanda-nagar", "chinthal", "beeramguda", "punjagutta"];
const GONE = [
  "/2024-diversity-equity-and-inclusion-report",
  "/salesforce-integration-generates-hn-success-in-healthcare",
];
const GOLD_RATE_TITLE = "Gold Rate in Hyderabad: How It Is Set and Checked | AK Gold";
const GOLD_RATE_DESCRIPTION =
  "Gold rates in Hyderabad change every working day. See how 22K, 24K and 18K rates are set, why buy-back rates differ, and call or WhatsApp for today's rate.";

let passed = 0;
let failed = 0;
const failures = [];

function check(name, ok, detail = "") {
  if (ok) {
    passed++;
    console.log(`PASS  ${name}`);
  } else {
    failed++;
    failures.push(name);
    console.log(`FAIL  ${name}${detail ? ` — ${detail}` : ""}`);
  }
}

async function get(path, options = {}) {
  const url = path.startsWith("http") ? path : `${BASE}${path === "/" ? "" : path}`;
  const res = await fetch(url, { redirect: "manual", ...options });
  const text = await res.text().catch(() => "");
  return { res, text, status: res.status, location: res.headers.get("location") || "" };
}

function decodeHtml(value) {
  return value
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function metaContent(html, name) {
  const tags = html.match(/<meta\b[^>]*>/gi) || [];
  const out = [];
  for (const tag of tags) {
    const n = tag.match(/\bname=["']([^"']+)["']/i);
    if (n && n[1].toLowerCase() === name.toLowerCase()) {
      const c = tag.match(/\bcontent=["']([^"']*)["']/i);
      out.push(c ? c[1] : "");
    }
  }
  return out;
}

function propertyContent(html, property) {
  const tags = html.match(/<meta\b[^>]*>/gi) || [];
  const out = [];
  for (const tag of tags) {
    const p = tag.match(/\bproperty=["']([^"']+)["']/i);
    if (p && p[1].toLowerCase() === property.toLowerCase()) {
      const c = tag.match(/\bcontent=["']([^"']*)["']/i);
      out.push(c ? c[1] : "");
    }
  }
  return out;
}

function canonicalUrls(html) {
  const tags = html.match(/<link\b[^>]*>/gi) || [];
  const out = [];
  for (const tag of tags) {
    if (/\brel=["']canonical["']/i.test(tag)) {
      const h = tag.match(/\bhref=["']([^"']*)["']/i);
      out.push(h ? h[1] : "");
    }
  }
  return out;
}

function jsonLdBlocks(html) {
  const blocks = [];
  const re = /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html))) {
    try {
      blocks.push(JSON.parse(m[1]));
    } catch (error) {
      blocks.push({ __parseError: String(error) });
    }
  }
  return blocks;
}

function collectTypes(value, set = new Set()) {
  if (!value || typeof value !== "object") return set;
  if (Array.isArray(value)) {
    value.forEach((entry) => collectTypes(entry, set));
    return set;
  }
  const type = value["@type"];
  if (Array.isArray(type)) type.forEach((t) => set.add(String(t)));
  else if (type) set.add(String(type));
  for (const key of Object.keys(value)) collectTypes(value[key], set);
  return set;
}

function h1Count(html) {
  return (html.match(/<h1\b[^>]*>/gi) || []).length;
}

function expectedCanonical(path) {
  return `${CANONICAL_HOST}${path === "/" ? "" : path}`;
}

async function main() {
  console.log(`Validating ${BASE} (${LOCAL ? "local build" : "live site"})\n`);

  // --- Sitemap ---
  const sitemap = await get("/sitemap.xml");
  const locs = [...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const baseForSitemap = CANONICAL_HOST;
  const expectedLocs = ROUTES.map((route) => `${baseForSitemap}${route === "/" ? "" : route}`);
  check("Sitemap returns 200", sitemap.status === 200, `status ${sitemap.status}`);
  check("Sitemap has 28 URLs", locs.length === 28, `found ${locs.length}`);
  check("Sitemap URL set matches expected 28 routes", expectedLocs.every((u) => locs.includes(u)) && locs.every((u) => expectedLocs.includes(u)));
  check("Sitemap has no Manikonda URL", !sitemap.text.toLowerCase().includes("manikonda"));

  // --- All 28 pages ---
  const pageResults = [];
  for (const path of ROUTES) {
    const { res, text, status } = await get(path);
    const robots = metaContent(text, "robots");
    const canonicals = canonicalUrls(text);
    const ld = jsonLdBlocks(text);
    const parseErrors = ld.filter((block) => block && block.__parseError);
    const types = collectTypes(ld);
    const disallowedTypes = [...types].filter((t) => t === "JewelryStore" || t === "Product");
    const xRobots = res.headers.get("x-robots-tag") || "";
    const title = (text.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || "";
    pageResults.push({ path, status, title, robots, canonicals, ld, types, parseErrors, disallowedTypes, xRobots, html: text });

    const ok =
      status === 200 &&
      robots.length === 1 &&
      robots[0].toLowerCase().includes("index") &&
      !robots[0].toLowerCase().includes("noindex") &&
      robots[0].includes("max-image-preview:large") &&
      canonicals.length === 1 &&
      canonicals[0] === expectedCanonical(path) &&
      h1Count(text) === 1 &&
      ld.length > 0 &&
      parseErrors.length === 0 &&
      disallowedTypes.length === 0 &&
      !xRobots &&
      metaContent(text, "viewport").length === 1;

    check(
      `Page ${path}`,
      ok,
      JSON.stringify({
        status,
        robots,
        canonicals,
        h1: h1Count(text),
        jsonLdBlocks: ld.length,
        parseErrors: parseErrors.length,
        disallowedTypes,
        xRobots,
      }),
    );
  }

  const allTypes = new Set();
  pageResults.forEach((page) => page.types.forEach((t) => allTypes.add(t)));
  check("Home has Organization schema", pageResults[0].types.has("Organization"));
  check("Home has WebSite schema", pageResults[0].types.has("WebSite"));
  check("Branch pages have LocalBusiness schema", BRANCHES.every((slug) => pageResults.find((p) => p.path === `/locations/${slug}`).types.has("LocalBusiness")));
  check("Service pages have Service schema", pageResults.find((p) => p.path === "/sell-gold-hyderabad").types.has("Service"));
  check("FAQ page has FAQPage schema", pageResults.find((p) => p.path === "/faq").types.has("FAQPage"));
  check("No JewelryStore or Product schema on any page", !allTypes.has("JewelryStore") && !allTypes.has("Product"));

  // --- Gold rate metadata ---
  const goldRate = pageResults.find((p) => p.path === "/gold-rate-today-hyderabad");
  const goldTitle = goldRate.title.trim();
  const goldDesc = decodeHtml((metaContent(goldRate.html, "description")[0] || "").trim());
  check("Gold rate page has approved title", goldTitle === GOLD_RATE_TITLE, goldTitle);
  check("Gold rate page has approved description", goldDesc === GOLD_RATE_DESCRIPTION);
  check(
    "Gold rate page is indexable",
    goldRate.status === 200 &&
      goldRate.robots.length === 1 &&
      !goldRate.robots[0].toLowerCase().includes("noindex") &&
      goldRate.canonicals[0] === expectedCanonical("/gold-rate-today-hyderabad"),
  );

  // --- robots.txt ---
  const robotsTxt = await get("/robots.txt");
  const robotsBody = robotsTxt.text.toLowerCase();
  check("robots.txt returns 200", robotsTxt.status === 200);
  check("robots.txt disallows /api/", /disallow:\s*\/api\//i.test(robotsTxt.text));
  check("robots.txt has Sitemap directive", /sitemap:\s*https:\/\/akgoldcompany\.com\/sitemap\.xml/i.test(robotsTxt.text));
  check("robots.txt has named AI agent groups", ["gptbot", "claudebot", "perplexitybot", "google-extended"].every((a) => robotsBody.includes(a.toLowerCase())));

  // --- 404 handling ---
  for (const path of ["/404-does-not-exist-akgold-test", "/locations/manikonda"]) {
    const { res, text, status } = await get(path);
    const robots = metaContent(text, "robots");
    const title = (text.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || "";
    check(
      `404 ${path}`,
      status === 404 &&
        robots.length === 1 &&
        robots[0].toLowerCase().includes("noindex") &&
        title.includes("Page not found | AK Gold Company") &&
        canonicalUrls(text).length === 0 &&
        propertyContent(text, "og:url").length === 0 &&
        !(res.headers.get("x-robots-tag") || ""),
      JSON.stringify({ status, robots, title, canonicals: canonicalUrls(text) }),
    );
  }

  // --- 410 handling ---
  for (const path of GONE) {
    const { res, status } = await get(path);
    const xRobots = res.headers.get("x-robots-tag") || "";
    check(`410 ${path}`, status === 410 && xRobots.toLowerCase().includes("noindex"), JSON.stringify({ status, xRobots }));
  }

  // --- Branch redirects ---
  for (const slug of BRANCHES) {
    const { status, location } = await get(`/branches/${slug}`);
    check(`Redirect /branches/${slug} -> /locations/${slug}`, (status === 301 || status === 308) && location.endsWith(`/locations/${slug}`), JSON.stringify({ status, location }));
    const target = await get(`/locations/${slug}`);
    check(`Redirect target /locations/${slug} returns 200`, target.status === 200, `status ${target.status}`);
  }
  const branchesRoot = await get("/branches");
  check("Redirect /branches -> /locations", (branchesRoot.status === 301 || branchesRoot.status === 308) && branchesRoot.location.endsWith("/locations"), JSON.stringify({ status: branchesRoot.status, location: branchesRoot.location }));
  const fakeBranch = await get("/branches/manikonda");
  check("/branches/manikonda returns 404 (no fake redirect)", fakeBranch.status === 404, `status ${fakeBranch.status}`);

  // --- Other legacy redirects ---
  for (const [from, to] of [
    ["/doorstep-gold-buying", "/doorstep-gold-buying-hyderabad"],
    ["/doorstep-silver-buying", "/doorstep-silver-buying-hyderabad"],
    ["/gold-rate", "/gold-rate-today-hyderabad"],
    ["/contact-us", "/contact"],
    ["/sell-gold", "/sell-gold-hyderabad"],
  ]) {
    const { status, location } = await get(from);
    check(`Redirect ${from} -> ${to}`, (status === 301 || status === 308) && location.endsWith(to), JSON.stringify({ status, location }));
  }

  // --- Utility and API ---
  for (const path of ["/llms.txt", "/llms-full.txt"]) {
    const { status } = await get(path);
    check(`${path} returns 200`, status === 200, `status ${status}`);
  }
  const apiGet = await get("/api/agentmail/send");
  check("API GET is rejected (405)", apiGet.status === 405, `status ${apiGet.status}`);

  // --- Host redirects (live only) ---
  if (LOCAL) {
    console.log("SKIP  HTTP -> HTTPS redirect (local build)");
    console.log("SKIP  WWW -> non-WWW redirect (local build)");
  } else {
    const host = new URL(BASE).hostname;
    const httpRes = await fetch(`http://${host}/`, { redirect: "manual" });
    check("HTTP -> HTTPS redirect", (httpRes.status === 301 || httpRes.status === 308) && (httpRes.headers.get("location") || "").startsWith("https://"), JSON.stringify({ status: httpRes.status, location: httpRes.headers.get("location") }));
    if (host === "akgoldcompany.com") {
      const wwwRes = await fetch(`https://www.${host}/`, { redirect: "manual" });
      const wwwLoc = wwwRes.headers.get("location") || "";
      check("WWW -> non-WWW redirect", (wwwRes.status === 301 || wwwRes.status === 308) && wwwLoc.startsWith(`https://${host}`), JSON.stringify({ status: wwwRes.status, location: wwwLoc }));
    }
  }

  console.log(`\nResult: ${passed} passed, ${failed} failed`);
  if (failed > 0) {
    console.log("Failed checks:\n- " + failures.join("\n- "));
    process.exit(1);
  }
}

main().catch((error) => {
  console.error("Validation script error:", error);
  process.exit(1);
});
