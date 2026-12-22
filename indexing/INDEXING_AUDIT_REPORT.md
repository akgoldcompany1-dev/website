# AK Gold Company — Google Indexing Audit Report

Date: 22 December 2026
Business: AK Gold Company — Gold and Silver Buyers, Hyderabad, Telangana
Canonical host: `https://akgoldcompany.com`
Scope: all public routes of the Next.js 15 website, produced by the current production build.

> **Second audit update (22 December 2026):** The 404 robots conflict (R1) is fixed in the source and verified on the local production build. The `/branches/:slug` wildcard was replaced with explicit redirects for the five verified branches, so `/branches/manikonda` now returns 404 directly. The gold-rate page remains indexable; an accurate title/description is proposed, not applied (R3). The live domain was crawled on 22 December 2026 and found to run an older build. Current status: `FINAL_INDEXING_READINESS_REPORT.md`. This report keeps the first-audit method and findings.

---

## 1. Method and limits

What I did:

- Built the site with `bun run build` (39 static pages, exit 0).
- Started the production server on `127.0.0.1:3000` and crawled every URL from
  `/sitemap.xml` (28 URLs) plus 26 extra paths (redirects, 404 tests, 410 URLs, API route,
  utility files). For each HTML page I recorded: HTTP status, headers (`X-Robots-Tag`),
  title, meta description, meta robots, canonical, H1 count, word count, image alt attributes,
  JSON-LD types and parse errors, and internal links.
- Checked all 28 unique internal link targets found across the pages.
- Followed 14 redirect starts hop by hop.
- Checked the 404 and 410 responses and the `robots.txt`, `sitemap.xml`, `llms.txt` and
  `llms-full.txt` files.

What I did NOT do, and what remains unknown:

- **Live domain not crawled.** Only the local production build was crawled. The live
  `https://akgoldcompany.com` site may not have this build deployed yet. HTTPS, `www` handling,
  live headers and live sitemap were not verified.
- **Real Google indexing status is unknown.** No Search Console property is verified and no
  Google index data was read. Every "index" status in this audit is a recommendation, not a
  confirmed indexing status. Only Search Console can confirm indexing.
- **No production indexing directive was changed.** No source file was edited in this task.
  Every deliverable is a new file in `website/indexing/`.
- Ranking is never guaranteed.

---

## 2. Website pages and canonical URLs

All 28 indexable URLs are on `https://akgoldcompany.com`, served as static HTML (HTTP 200,
200 on every check below). Every page has one self-referencing canonical that matches its
sitemap URL. The homepage canonical is `https://akgoldcompany.com` (no trailing slash),
which matches the sitemap and `og:url`.

| Group | URL | Canonical URL |
|---|---|---|
| Homepage | `/` | `https://akgoldcompany.com` |
| Services hub | `/services` | `https://akgoldcompany.com/services` |
| Gold buying | `/sell-gold-hyderabad` | `https://akgoldcompany.com/sell-gold-hyderabad` |
| Gold buying (comparison) | `/gold-buyers-in-hyderabad` | `https://akgoldcompany.com/gold-buyers-in-hyderabad` |
| Old gold buying | `/old-gold-buyers-hyderabad` | `https://akgoldcompany.com/old-gold-buyers-hyderabad` |
| Broken gold buying | `/broken-gold-buyers-hyderabad` | `https://akgoldcompany.com/broken-gold-buyers-hyderabad` |
| Gold jewellery buying | `/gold-jewellery-buyers-hyderabad` | `https://akgoldcompany.com/gold-jewellery-buyers-hyderabad` |
| Pledged gold | `/release-pledged-gold-hyderabad` | `https://akgoldcompany.com/release-pledged-gold-hyderabad` |
| Gold rate reference | `/gold-rate-today-hyderabad` | `https://akgoldcompany.com/gold-rate-today-hyderabad` |
| Silver buying | `/silver-buyers-in-hyderabad` | `https://akgoldcompany.com/silver-buyers-in-hyderabad` |
| Doorstep gold | `/doorstep-gold-buying-hyderabad` | `https://akgoldcompany.com/doorstep-gold-buying-hyderabad` |
| Doorstep silver | `/doorstep-silver-buying-hyderabad` | `https://akgoldcompany.com/doorstep-silver-buying-hyderabad` |
| Location hub | `/locations` | `https://akgoldcompany.com/locations` |
| Branch (verified) | `/locations/kukatpally` | `https://akgoldcompany.com/locations/kukatpally` |
| Branch (verified) | `/locations/chanda-nagar` | `https://akgoldcompany.com/locations/chanda-nagar` |
| Branch (verified) | `/locations/chinthal` | `https://akgoldcompany.com/locations/chinthal` |
| Branch (verified) | `/locations/beeramguda` | `https://akgoldcompany.com/locations/beeramguda` |
| Branch (verified) | `/locations/punjagutta` | `https://akgoldcompany.com/locations/punjagutta` |
| FAQ | `/faq` | `https://akgoldcompany.com/faq` |
| About Us | `/about` | `https://akgoldcompany.com/about` |
| Contact Us | `/contact` | `https://akgoldcompany.com/contact` |
| Blog hub | `/blog` | `https://akgoldcompany.com/blog` |
| Guide | `/blog/selling-gold-without-bill-hyderabad` | `https://akgoldcompany.com/blog/selling-gold-without-bill-hyderabad` |
| Guide | `/blog/why-gold-buyers-deduct-making-charges` | `https://akgoldcompany.com/blog/why-gold-buyers-deduct-making-charges` |
| Guide | `/blog/how-much-for-10-grams-of-gold-hyderabad` | `https://akgoldcompany.com/blog/how-much-for-10-grams-of-gold-hyderabad` |
| Guide | `/blog/old-gold-vs-broken-gold-price-per-gram` | `https://akgoldcompany.com/blog/old-gold-vs-broken-gold-price-per-gram` |
| Guide | `/blog/selling-gold-documents-cash-limits-hyderabad` | `https://akgoldcompany.com/blog/selling-gold-documents-cash-limits-hyderabad` |
| Legal | `/privacy` | `https://akgoldcompany.com/privacy` |

Pages requested by the brief that do **not** exist:

- **Manikonda branch page** — not created. No verified branch details exist. See R2.
- **Old silver buying page** — not separate. Old silver is covered on
  `/silver-buyers-in-hyderabad`. See `CONSOLIDATION_REQUIRED.txt`.

---

## 3. Indexing master list summary

Full 14-column spreadsheet: `GOOGLE_INDEXING_MASTER.xlsx` (2 sheets: "Indexing Master" and
"Excluded & Redirects") and `GOOGLE_INDEXING_MASTER.csv`.

| Recommended status | Count | URLs |
|---|---|---|
| INDEX – High priority | 11 | `/`, `/sell-gold-hyderabad`, `/gold-buyers-in-hyderabad`, `/old-gold-buyers-hyderabad`, `/broken-gold-buyers-hyderabad`, `/silver-buyers-in-hyderabad`, `/doorstep-gold-buying-hyderabad`, `/doorstep-silver-buying-hyderabad`, `/locations`, `/locations/kukatpally`, `/locations/chinthal` |
| INDEX – Medium priority | 14 | `/services`, `/gold-jewellery-buyers-hyderabad`, `/release-pledged-gold-hyderabad`, `/locations/chanda-nagar`, `/locations/beeramguda`, `/locations/punjagutta`, `/faq`, `/about`, `/contact`, 5 blog articles |
| INDEX – Low priority | 2 | `/blog`, `/privacy` |
| REVIEW – Needs owner input (keep indexed) | 1 | `/gold-rate-today-hyderabad` |
| NOINDEX – Not intended for search | 0 content pages | API routes, 404s and 410s only (see `NOINDEX_PAGES.txt`) |
| CONSOLIDATE – Merge | 0 mandatory | Two watch items only (see `CONSOLIDATION_REQUIRED.txt`) |

Columns in the master list: page number, page name, complete canonical URL, page category,
primary target keyword, secondary keywords, search intent, recommended indexing status,
sitemap inclusion status, canonical tag status, robots meta status, schema markup status,
SEO priority, reason for indexing or exclusion.

Keyword targets are recommendations. They were chosen from the brief and the actual page
content; they are not rank claims.

---

## 4. Technical indexing validation (verified on the production build)

| Check | Result | Detail |
|---|---|---|
| HTTP status 200 | Pass, 28/28 | Every sitemap URL returned 200 on the local production server. |
| Indexability | Pass, 28/28 | Robots meta `index, follow, max-image-preview:large` on every page; exactly one robots meta tag per page. |
| X-Robots-Tag header | Pass | No `X-Robots-Tag` on any of the 28 pages. The two 410 URLs send `X-Robots-Tag: noindex` (correct). |
| Canonical URL | Pass, 28/28 | One self-referencing canonical per page; matches the sitemap URL; homepage canonical equals sitemap and `og:url`. |
| Title / description | Pass, 28/28 | Exactly one `<title>` and one meta description per page. |
| Heading structure | Pass, 28/28 | Exactly one H1 per page (H1 includes the Telugu heading on bilingual pages, in the same H1 element). |
| Meta robots conflicts | Pass on all pages (second audit) | One robots tag on all 28 content pages. 404 pages now return one `noindex` tag (R1 fixed on the local build). |
| Sitemap inclusion | Pass, 28/28 | All 28 canonical pages are in the sitemap. Sitemap has 28 unique URLs, no redirects, no noindex URLs, no duplicates, no 404s, no API or utility files. |
| robots.txt | Pass | Allows `/`, disallows `/api/`, lists 12 AI agents with the same rule, has `Sitemap:` and `Host:` lines. No content page is blocked. |
| Internal links | Pass | 28 unique internal link targets found across all pages; every one returns 200. No broken internal links. |
| Redirect chains | Pass (second audit) | Every verified-branch redirect is a single 308 hop to a 200 page. `/branches/manikonda` now returns 404 directly (no redirect to a missing page). |
| Duplicate content | Pass | 28 unique titles, 28 unique descriptions, different body text on each page. No duplicate canonical. |
| Soft 404 | Pass | No thin/empty page. Main-content word counts: minimum 350 (`/contact`), 385 (`/blog`), 410 (`/privacy`), 571 (`/locations`); all service, branch and article pages are 673–2,856 words. |
| 404 handling | Pass (R1 fixed) | Unknown URLs return HTTP 404 with one `noindex` tag (follow default), title "Page not found | AK Gold Company", no canonical or Open Graph, no `X-Robots-Tag`. Valid pages keep their own `index, follow, max-image-preview:large` tag. |
| 410 handling | Pass | 2 legacy off-topic WordPress URLs return 410 with `X-Robots-Tag: noindex`. |
| Mobile accessibility | Pass (automated) | Responsive viewport meta on all 28 pages. Earlier browser checks at mobile width covered the homepage, `/faq` and `/doorstep-gold-buying-hyderabad` with no console errors. Not every page was visually checked on a device. |
| Image alt text | Pass (automated) | 0 images in `<main>` without alt text across all 28 pages. |
| Structured data validity | Pass | Every JSON-LD block parses (0 parse errors). `Organization` on 28/28 pages with name, ID and phone; `WebSite` on 28/28; `WebPage` + `BreadcrumbList` on 28/28; `LocalBusiness` only on the 5 verified branch pages; `Service` on 8 service/doorstep pages; `FAQPage` on 12 pages; `Article` on the 5 blog posts. No `Product`, no `JewelryStore`. |
| Security headers | Pass | `X-Content-Type-Options: nosniff` and `Referrer-Policy: strict-origin-when-cross-origin` on HTML responses. |
| AI files | Pass | `/llms.txt` and `/llms-full.txt` return 200 as plain text; not in sitemap (they are not search landing pages). |
| API routes | Pass | `/api/*` returns 405 on GET and is disallowed in robots.txt. |
| HTTPS / live host | Checked live 22 Dec 2026 | HTTPS 200, `www` → 301 → non-www, `http` → 301 → HTTPS. Live runs an older build (24 URLs, JewelryStore schema); see `FINAL_INDEXING_READINESS_REPORT.md`. |

Schema detail per page type (from the crawl):

- Homepage: WebPage, BreadcrumbList, FAQPage (6 Q&A), Organization, WebSite.
- Gold pages (`/sell-gold`, `/old-gold`, `/broken-gold`, `/gold-jewellery`, `/release-pledged`):
  WebPage, BreadcrumbList, Service, FAQPage (5–6 Q&A), Organization, WebSite.
- `/gold-buyers-in-hyderabad`: WebPage, BreadcrumbList, FAQPage (7 Q&A), Organization, WebSite.
- `/gold-rate-today-hyderabad`: WebPage, BreadcrumbList, FAQPage (5 Q&A), Organization, WebSite.
- `/silver-buyers-in-hyderabad`: WebPage, BreadcrumbList, Service, FAQPage (10 Q&A), Organization, WebSite.
- Both doorstep pages: WebPage, BreadcrumbList, Service, FAQPage (6 Q&A), Organization, WebSite.
- Branch pages: WebPage, BreadcrumbList, LocalBusiness, FAQPage (4 Q&A), Organization, WebSite
  (LocalBusiness has name, address, phone, parentOrganization, hasMap, areaServed, makesOffer.
  No hours, coordinates, photos or ratings — not verified).
- `/faq`: WebPage, BreadcrumbList, FAQPage (35 Q&A), Organization, WebSite.
- Blog posts: WebPage, BreadcrumbList, Article, FAQPage (3 Q&A), Organization, WebSite.
- `/services`, `/locations`, `/about`, `/contact`, `/blog`, `/privacy`: WebPage, BreadcrumbList,
  Organization, WebSite.

---

## 5. Redirects, exclusions and non-page URLs (verified)

> Second audit update: the `/branches/:slug` wildcard was replaced by explicit redirects for the five verified branches. The local build now returns 308 → 200 for those and 404 directly for `/branches/manikonda`. Live still runs the older build (see `FINAL_INDEXING_READINESS_REPORT.md`).

Single-hop 308 redirects (not in sitemap, not to be submitted):

| From | To | Final status |
|---|---|---|
| `/branches` | `/locations` | 200 |
| `/branches/kukatpally` | `/locations/kukatpally` | 200 |
| `/branches/chinthal` | `/locations/chinthal` | 200 |
| `/branches/manikonda` | `/locations/manikonda` | **404** (no page) |
| `/services-original` (and subpaths) | `/services` | 200 |
| `/service` | `/services` | 200 |
| `/contact-us` | `/contact` | 200 |
| `/blogs`, `/blogs/:slug`, `/blog/:year/:slug` | `/blog` | 200 |
| `/home`, `/index.php` | `/` | 200 |
| `/sell-gold` | `/sell-gold-hyderabad` | 200 |
| `/doorstep-gold-buying` | `/doorstep-gold-buying-hyderabad` | 200 |
| `/doorstep-silver-buying` | `/doorstep-silver-buying-hyderabad` | 200 |
| `/old-gold` | `/old-gold-buyers-hyderabad` | 200 |
| `/gold-rate` | `/gold-rate-today-hyderabad` | 200 |

Other non-sitemap URLs tested:

- `/robots.txt` → 200 text/plain.
- `/sitemap.xml` → 200 application/xml (28 URLs).
- `/llms.txt`, `/llms-full.txt` → 200 text/plain.
- `/api/agentmail/send` → 405 on GET (robots.txt disallows `/api/`).
- `/404-does-not-exist-akgold-test` → 404.
- `/sitemap-index.xml` → 404 (no sitemap index used; 28 URLs fit one sitemap).
- `/locations/manikonda` → 404 (no verified branch).
- `/2024-diversity-equity-and-inclusion-report` and
  `/salesforce-integration-generates-hn-success-in-healthcare` → 410 with `X-Robots-Tag: noindex`.

No admin, login, customer account, site-search, thank-you, private customer or staging pages
exist in the project.

---

## 6. Issues, flags and proposed changes

Ordered by impact. None of these blocks the 28 content pages from being indexed.

### R1 — 404 template outputs two conflicting robots meta tags (FIXED in second audit)

Status: **fixed**. `app/layout.tsx` no longer sets homepage-level robots, canonical, title, description or Open Graph data. `app/not-found.tsx` sets its own title and description. Verified on the local build: HTTP 404, one `<meta name="robots" content="noindex">` tag (follow is the default), title "Page not found | AK Gold Company", no canonical or Open Graph, no `X-Robots-Tag`. The live domain still shows the old behaviour until it is redeployed.

Original finding (first audit): a 404 response (for example `/locations/manikonda`) contained

```html
<meta name="robots" content="noindex"/>          <!-- added by Next.js for 404 -->
<meta name="robots" content="index, follow"/>    <!-- inherited from app/layout.tsx -->
```

It also shows the homepage `<title>` instead of a "Page not found" title.

Impact: low. The HTTP 404 status keeps the URL out of the index and Google uses the most
restrictive robots value (`noindex`). Still, conflicting tags are a technical defect and should
be cleaned up.

Original proposed change (applied in the second audit):

1. Remove the `robots` block from `metadata` in `app/layout.tsx`. Every content page already sets
   its own robots tag through `pageMetadata()` (verified: 28 of 28 pages have one
   `index, follow, max-image-preview:large` tag). The 404 template then keeps only the `noindex`.
2. Optional: set a 404-specific title ("Page not found | AK Gold Company").
3. Rebuild and re-check `/locations/manikonda`: verified HTTP 404 and a single `noindex` tag.

### R2 — Manikonda branch: no verified page (owner data needed)

Manikonda is a target locality in the brief, but no branch address is verified. No page exists,
which is correct. **Second audit:** the `/branches/:slug` wildcard was replaced with explicit
redirects for the five verified branches only, so `/branches/manikonda` now returns 404 directly
on the local build (no redirect to a missing page). Do not create a page, doorway page or indexing request until the owner supplies
a verified address, phone, hours, coordinates and real photos. Then add `/locations/manikonda`
with unique content, LocalBusiness schema, FAQPage and a sitemap entry.

### R3 — `/gold-rate-today-hyderabad` (REVIEW; title/description proposed, not applied)

The page (1,134 words, 5 FAQs) explains how the rate is set but states that no fixed rate is
printed and asks readers to call. Queries for "gold rate today hyderabad" expect a number and
a date. No authorized, verified rate source is available (`publishedRates` and `updatedOn` are
null). No prices were invented and no real-time update is claimed. The page stays indexable
and in the sitemap.

Second audit recommendation (proposed, awaiting owner approval):

- Title: `Gold Rate in Hyderabad: How It Is Set and Checked | AK Gold` (59 chars).
- Description: `Gold rates in Hyderabad change every working day. See how 22K, 24K and 18K rates are set, why buy-back rates differ, and call or WhatsApp for today's rate.` (155 chars).
- Optional copy: eyebrow `Live rate · Hyderabad` → `Rate guide · Hyderabad`; hero note `Updated at the counter daily · 22K, 24K and 18K` → `Call or WhatsApp for today's rate · 22K, 24K and 18K`; intro `we publish the rate in force at each branch` → `we confirm the rate in force at each branch`.

Alternative: owner supplies a verified daily date-stamped rate source, an update owner and an
update time. Then `publishedRates` and `updatedOn` in `lib/gold-rates.ts` can be filled.

### R4 — Branch LocalBusiness data is incomplete (owner data needed)

Missing and not invented: opening hours (`openingHoursSpecification`), geo coordinates (`geo`),
branch photos (`image`), and branch-specific Google Maps place links. Pages correctly say timings
are confirmed by phone. Adding verified values improves local relevance and rich results.

### R5 — Phone number must be confirmed (owner data needed)

The site uses `+91 63008 69381`. The old WordPress site published `+91 95816 32666`.
The number on the website, schema and Google Business Profiles must match. Change it once in
`lib/site.ts` after the owner confirms.

### R6 — Search Console verification and GA4 are not configured

The verification tag is still a placeholder in `app/layout.tsx`. GA4 loads only when
`NEXT_PUBLIC_GA4_ID` is set in Netlify. Without verification, indexing cannot be confirmed.

### R7 — Live-domain checks pending deploy

Not yet verified on `https://akgoldcompany.com`: HTTPS, `www` → non-www redirect, live headers,
live sitemap, 200 status on all 28 URLs, and Netlify redirects. Run the checks in
`GOOGLE_SEARCH_CONSOLE_CHECKLIST.md` after deploy.

### R8 — "Chintal" vs "Chinthal" spelling (minor)

The brief spells it "Chintal"; the verified branch page uses "Chinthal". No new URL is needed.
The secondary keyword on the Chinthal page includes "chintal". If GSC shows demand with the
"Chintal" spelling, add one natural sentence to the page that mentions it.

### R9 — No separate old-silver page (by design)

Old silver is covered on `/silver-buyers-in-hyderabad`. Do not publish a near-duplicate. See
`CONSOLIDATION_REQUIRED.txt`.

### Observation — homepage canonical without trailing slash

Canonical, sitemap and `og:url` all use `https://akgoldcompany.com` (no trailing slash) and are
consistent. No change needed. If GSC reports a different Google-selected canonical after launch,
inspect that URL.

---

## 7. XML sitemap

- Live route: `/sitemap.xml` (generated by `app/sitemap.ts`).
- `UPDATED_SITEMAP.xml` in this folder is the exact sitemap generated by the current production
  build (copied from `http://127.0.0.1:3000/sitemap.xml`). No sitemap change was required: all
  28 URLs are canonical, indexable and valuable, and no redirected, noindex, duplicate or broken
  URL is included.
- 28 unique URLs. `lastmod`: 2026-12-22 for content pages and branches; 2026-12-05 for the five
  blog posts (their modified dates). `changefreq` and `priority` are included; Google ignores
  both, they are harmless.
- No sitemap index file is needed (limit is 50,000 URLs per sitemap).
- After deploy: confirm `https://akgoldcompany.com/sitemap.xml` matches this file, then submit
  it in Search Console.

---

## 8. Google Search Console submission plan

The step-by-step checklist is in `GOOGLE_SEARCH_CONSOLE_CHECKLIST.md`. Short version:

1. Verify ownership (Domain property by DNS TXT preferred; or HTML tag placeholder in
   `app/layout.tsx`).
2. Submit `https://akgoldcompany.com/sitemap.xml`; expect 28 discovered URLs.
3. Inspect the homepage; request indexing only if it is not indexed.
4. Inspect the 10 high-priority URLs in the checklist; request indexing only for URLs that are
   not yet indexed.
5. Confirm indexability signals in URL Inspection: 200, indexing allowed, canonical, schema.
6. Weekly, then monthly: review Indexing > Pages (Indexed / Not indexed and reasons).
7. Track the indexed count against the 28-page ceiling.
8. Fix errors as they appear: 5xx, redirect errors, unexpected noindex or robots blocks,
   Google-chosen canonical different from the declared canonical.
9. Resolve canonical issues: confirm `https://akgoldcompany.com`, non-www, one canonical per page,
   `www` redirected at the host if both are reachable.
10. Monitor Performance: clicks, impressions, CTR and positions for the primary keywords, per
    page and per branch. Record results in the status log in the checklist. Do not call a URL
    indexed until GSC shows it.

---

## 9. Deliverables

All files are in `website/indexing/`:

| File | Purpose |
|---|---|
| `GOOGLE_INDEXING_MASTER.xlsx` | 2 sheets: 28-page indexing master (14 columns) + excluded/redirect/410/404/API URLs (from the crawl). |
| `GOOGLE_INDEXING_MASTER.csv` | Same 28-page master list, UTF-8 (with BOM) for Excel or Sheets. |
| `INDEX_PAGES.txt` | All pages recommended for indexing, grouped by priority, with the copy-ready URL list (27 index + 1 review). |
| `NOINDEX_PAGES.txt` | What should stay out of the index and how it is handled today (API, 404, 410, redirects, utility files); no content page is recommended for noindex. |
| `CONSOLIDATION_REQUIRED.txt` | Zero mandatory merges; overlap watch list; missing Manikonda and old-silver notes; handled legacy aliases. |
| `GOOGLE_SEARCH_CONSOLE_CHECKLIST.md` | 10-step GSC submission and monitoring plan, do-not-submit list, status log. |
| `UPDATED_SITEMAP.xml` | Exact sitemap from the current production build (28 URLs, unchanged because it already meets the rules). |
| `INDEXING_AUDIT_REPORT.md` | This report. |
| `FINAL_INDEXING_READINESS_REPORT.md` | Second-audit report: 404 fix, gold-rate proposal, live validation, readiness verdict. |
| `LIVE_URL_VALIDATION.csv` | Local vs live check of 28 URLs, redirects, 404/410/API, robots, sitemap, internal links and mobile viewport. |
| `OWNER_INFORMATION_REQUIRED.md` | Owner request for 8 missing information groups. |
| `GOOGLE_SEARCH_CONSOLE_SUBMISSION_LIST.txt` | Final 4-category URL list for GSC inspection and indexing requests. |

No source file, sitemap generator, robots rule or index directive was changed in the first audit.
In the second audit, `app/layout.tsx`, `app/not-found.tsx` and `next.config.ts` were changed to
fix R1 and the Manikonda redirect. R3 (gold-rate title/description) and the owner data items
R2, R4, R5, R6 still need owner input or approval. Live deployment is pending.
