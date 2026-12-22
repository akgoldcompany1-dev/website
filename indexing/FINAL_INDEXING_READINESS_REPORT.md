# AK Gold Company — Final Indexing Readiness Report

Date: 22 December 2026
Canonical host: `https://akgoldcompany.com`
Scope: second indexing audit. Local production build (Next.js 15.5.29) and live domain `https://akgoldcompany.com` were crawled on 22 December 2026.

**Readiness at a glance**

| Area | Status | Detail |
|---|---|---|
| Local production build | **Ready** | 28/28 canonical pages return 200, one robots tag, one H1, one self-referencing canonical, valid JSON-LD, no X-Robots-Tag. Sitemap has 28 URLs. 404 conflict is fixed. |
| Live production domain | **Not ready — redeploy required** | Live runs an older build: sitemap has 24 URLs, 4 new pages return 404, schema still uses `JewelryStore`, `/branches` redirects are missing, and the old 404 conflict is still live. |
| Google Search Console | **Not ready** | Property is not verified. The verification tag is still a placeholder in `app/layout.tsx`. No GSC data has been read. No indexing success is claimed. |
| Owner information | **Pending** | 8 items need owner confirmation. See `OWNER_INFORMATION_REQUIRED.md`. |

**No URL is confirmed indexed.** All "ready" statements below describe technical readiness and recommendations. Only Google Search Console can confirm indexing.

---

## 1. Task 1 — 404 robots conflict (fixed)

### Cause

- `app/layout.tsx` set `robots: index, follow`, the homepage canonical, the homepage title and Open Graph data for the whole site.
- `app/not-found.tsx` had no metadata. It inherited the homepage metadata.
- Next.js adds its own `<meta name="robots" content="noindex">` to 404 responses.
- Result before the fix: two robots tags (`noindex` + `index, follow`) and the homepage title on 404 pages.

### Changes applied

| File | Change |
|---|---|
| `app/layout.tsx` | Removed page-level metadata from the root layout: description, keywords, canonical `alternates`, Open Graph, Twitter and `robots`. Kept shared values: `metadataBase`, brand title default, application name, authors, icons and the verification placeholder. Every real page already sets its own metadata through `pageMetadata()` in `lib/seo.ts`. |
| `app/not-found.tsx` | Added its own metadata: title `Page not found | AK Gold Company` and a short description. No custom robots tag is added, because Next.js already adds the single `noindex` tag on 404 responses. |

### Verification on the local production build

- `GET /locations/manikonda` and `GET /404-does-not-exist-akgold-test`: HTTP **404**.
- Robots tags: **1** — `<meta name="robots" content="noindex">`. `follow` is the default when a robots tag does not state it, so the effective directive is `noindex, follow`.
- Title: `Page not found | AK Gold Company`.
- Canonical: none. Open Graph URL: none. `X-Robots-Tag`: none.
- Valid pages are not affected: all 28 sitemap URLs still return 200 with exactly one `index, follow, max-image-preview:large` tag, one self-referencing canonical, one H1, valid JSON-LD and no `X-Robots-Tag` (full check in `LIVE_URL_VALIDATION.csv`).

Note: the live domain still serves the older 404 behaviour (two robots tags and the homepage title) until the current build is deployed.

---

## 2. Task 2 — Gold rate page (`/gold-rate-today-hyderabad`)

### What the page actually contains

- The page explains how the gold rate is set, how buy-back rates differ from showroom rates, and how to check an offer.
- It does **not** print a gold price. `lib/gold-rates.ts` has `publishedRates` set to `null` for 24K, 22K, 18K and 14K, and `updatedOn` set to `null`.
- The rate panel tells readers to call or WhatsApp the branch. The calculator asks the visitor to enter the rate they were quoted.
- The page is indexable today: local build returns 200, robots `index, follow, max-image-preview:large`, self-referencing canonical, FAQPage schema.

### Decision

No authorized, verified gold-rate data source is available. I did not add prices, a feed, or any claim of real-time updates. The page stays **indexable and in the sitemap**.

### Recommended SEO title and description (proposed — NOT applied)

| Field | Current | Proposed |
|---|---|---|
| Title (59 chars) | `Gold Rate in Hyderabad Today — 22K & 24K per Gram \| AK Gold` | `Gold Rate in Hyderabad: How It Is Set and Checked \| AK Gold` (59 chars) |
| Meta description (155 chars) | `Today's gold rate in Hyderabad for 22K, 24K and 18K per gram and per 10 grams, plus what the rate actually means when you sell old gold.` | `Gold rates in Hyderabad change every working day. See how 22K, 24K and 18K rates are set, why buy-back rates differ, and call or WhatsApp for today's rate.` (155 chars) |

Optional copy changes for consistency (also proposed, not applied):

- Eyebrow: `Live rate · Hyderabad` → `Rate guide · Hyderabad`.
- Hero note: `Updated at the counter daily · 22K, 24K and 18K` → `Call or WhatsApp for today's rate · 22K, 24K and 18K`.
- Intro sentence: `we publish the rate in force at each branch` → `we confirm the rate in force at each branch`.

These changes require owner approval. The exact file to edit is `lib/content/services.ts` (gold-rate entry), and the master list row 9 already records this review item.

### If the owner wants a live or daily rate later

The code already supports date-stamped rates: fill `publishedRates` and `updatedOn` in `lib/gold-rates.ts`. Before doing that, the owner must provide:

1. The authorized rate source (for example, the counter buy-back rate approved by the owner, with the source named).
2. Who updates it and at what time each working day.
3. The rule for holidays or missed updates, and how the page shows the last verified date.

Without that process, the page must stay an explanation page and must not promise a live number.

---

## 3. Task 3 — Owner information required

The complete request with fields, current state and what each answer changes is in **`OWNER_INFORMATION_REQUIRED.md`**.

Items covered:

1. Official business phone number — conflict between `+91 63008 69381` (current site and schema) and `+91 95816 32666` (old WordPress site). **Not selected without confirmation.**
2. Branch-wise addresses — confirm the 5 verified branch addresses; confirm whether a real Manikonda branch exists.
3. Branch opening hours — none published; needed for page copy and `openingHoursSpecification`.
4. Branch coordinates — latitude/longitude and exact entrance per branch; needed for schema `geo` and directions.
5. Genuine branch photographs — real exterior/interior/counter photos per branch, with permission to use them.
6. Doorstep service coverage — areas/pincodes, distance, visit charge, minimum quantity, payment method and timing, safety/ID process.
7. Official WhatsApp numbers — central or branch numbers, and who monitors them.
8. Google Search Console verification details — DNS TXT or HTML tag token, account access, GA4 ID if available, and Google Business Profile links.

No missing information was invented. The website keeps cautious wording until the owner confirms these facts.

---

## 4. Task 4 — Manikonda

- No Manikonda branch page exists. No Manikonda entry exists in `lib/site.ts`, `lib/content/branches.ts` or `app/sitemap.ts`.
- Local sitemap: 28 URLs, **0 Manikonda URLs**. Live sitemap: 24 URLs, **0 Manikonda URLs**.
- Change applied in `next.config.ts`: the wildcard redirect `/branches/:slug` was replaced by explicit redirects for the five verified branches only (`kukatpally`, `chanda-nagar`, `chinthal`, `beeramguda`, `punjagutta`).
- Result: `/branches/manikonda` now returns **404 directly** on the local build. It does not redirect to `/locations/manikonda` (a missing page).
- `/locations/manikonda` returns 404 on the local build and live domain.
- No fake branch page, doorway page, schema entry, internal link or sitemap entry was added. Manikonda stays out until a real branch is verified with address, phone, hours, coordinates and photographs.

---

## 5. Task 5 — Live website validation

Method: crawled the live domain `https://akgoldcompany.com` and the local production build on `127.0.0.1:3000` on 22 December 2026. Every row is in **`LIVE_URL_VALIDATION.csv`** (28 intended URLs plus redirects, 404/410 tests, utility files and site-level checks).

### Critical finding: live site is an older build

The live domain is reachable over HTTPS and serves the new brand title, but it is **not** the current source build.

| Check | Local production build (current source) | Live domain (22 Dec 2026) |
|---|---|---|
| Sitemap | 200, **28 URLs** | 200, **24 URLs** |
| Pages missing on live | — | `/silver-buyers-in-hyderabad`, `/doorstep-gold-buying-hyderabad`, `/doorstep-silver-buying-hyderabad`, `/privacy` all return **404** |
| Schema on common pages | `Organization` + `LocalBusiness` on branches | Still **`JewelryStore`**; no `Organization`, no `LocalBusiness` |
| Titles | Updated (silver/doorstep/FAQ/branch titles) | Older titles on `/faq` and all 5 branch pages |
| `/branches/*` redirects | 308 to verified branch pages | **404** (redirects not deployed) |
| `/doorstep-gold-buying`, `/doorstep-silver-buying` | 308 to new doorstep pages | **404** |
| 404 template | HTTP 404, one `noindex` tag, title "Page not found", no canonical | HTTP 404, **two robots tags** (`noindex` + `index, follow`), homepage title |
| `/robots.txt` | 200, `Sitemap:`, `Disallow: /api/`, 12 named AI agent groups | 200, `Sitemap:` present, **no `/api/` disallow**, no AI agent groups |
| `/llms.txt`, `/llms-full.txt` | 200 | **404** |
| 410 URLs | 410 + `X-Robots-Tag: noindex` | 410 + `X-Robots-Tag: noindex` (pass) |
| HTTPS, `www` and `http` | not applicable | `https://www.` → 301 → `https://akgoldcompany.com/`; `http://` → 301 → HTTPS (pass) |
| Canonical host | `https://akgoldcompany.com` | same (pass) |

### Live checks that pass on the 24 live pages

- All 24 live sitemap URLs return HTTP 200.
- Each has one self-referencing canonical, one `index, follow, max-image-preview:large` robots tag, no `X-Robots-Tag`, one H1, valid JSON-LD, and a responsive viewport meta.
- All 24 internal link targets return 200.
- `/sitemap.xml` and `/robots.txt` are accessible.
- `/api/agentmail/send` returns 405 on GET.
- Manikonda is absent from the live sitemap.
- Mobile rendering: viewport meta is present on 24/24 live pages (automated). Earlier browser checks at mobile width covered `/`, `/faq` and `/doorstep-gold-buying-hyderabad` on the local build; every live page was not visually checked on a device.

### Verdict

**Live validation fails for the current build because the current build is not deployed.** The live site must be redeployed from the current source, then `LIVE_URL_VALIDATION.csv` must be re-run against live. Until then, Google Search Console would see the older 24-page site, with `JewelryStore` schema and the 404 conflict.

---

## 6. Task 6 — Google Search Console readiness

Full list: **`GOOGLE_SEARCH_CONSOLE_SUBMISSION_LIST.txt`**.

| Group | Count | URLs |
|---|---|---|
| 1. Ready for submission (after redeploy + GSC verification) | 20 | `/`, `/sell-gold-hyderabad`, `/gold-buyers-in-hyderabad`, `/old-gold-buyers-hyderabad`, `/broken-gold-buyers-hyderabad`, `/silver-buyers-in-hyderabad`, `/locations`, `/services`, `/gold-jewellery-buyers-hyderabad`, `/release-pledged-gold-hyderabad`, `/faq`, `/about`, `/contact`, `/blog`, `/privacy`, and 5 blog posts |
| 2. Requires content improvement | 1 | `/gold-rate-today-hyderabad` — keep indexable; apply approved title/description or provide a verified rate process |
| 3. Requires owner verification | 7 | 5 branch pages (phone, hours, coordinates, real photos) and 2 doorstep pages (coverage, visit charge, payment timing, WhatsApp) |
| 4. Must not be submitted | Redirects, 410s, 404s, API, utility files | See `GOOGLE_SEARCH_CONSOLE_SUBMISSION_LIST.txt` |

Preconditions before any submission request:

1. Owner supplies the GSC verification token or DNS TXT record. The verification tag is still commented out in `app/layout.tsx`.
2. Current build is deployed to `https://akgoldcompany.com`.
3. Post-deploy crawl confirms the live site matches the local build (28 URLs, 200, robots, canonicals, schema, 404 fix, redirects).
4. Submit `https://akgoldcompany.com/sitemap.xml` once.
5. Inspect and request indexing per the submission list. Record each result in `GOOGLE_SEARCH_CONSOLE_CHECKLIST.md`.

Do not call a page indexed until the GSC URL Inspection tool or Page indexing report shows it. Ranking is not guaranteed.

---

## 7. Task 7 — Files updated or created in `website/indexing/`

New files:

| File | Purpose |
|---|---|
| `FINAL_INDEXING_READINESS_REPORT.md` | This report. |
| `LIVE_URL_VALIDATION.csv` | 62-row check sheet: 28 intended URLs, redirects, 404/410/API/utility files, internal links, host redirects, mobile viewport and deployment parity, with local and live values. |
| `OWNER_INFORMATION_REQUIRED.md` | Owner request for the 8 missing information groups. |
| `GOOGLE_SEARCH_CONSOLE_SUBMISSION_LIST.txt` | Final URL list split into 4 submission categories. |

Updated files:

| File | Update |
|---|---|
| `GOOGLE_INDEXING_MASTER.csv` | Row 9 (gold rate page) updated to show the proposed title/description review and keep-indexable status. |
| `GOOGLE_INDEXING_MASTER.xlsx` | Row 9 updated to match the CSV. |
| `INDEXING_AUDIT_REPORT.md` | Added second-audit update notes for R1 (fixed), R2/Manikonda redirect, R3 (recommendation) and live status. |
| `GOOGLE_SEARCH_CONSOLE_CHECKLIST.md` | Updated to reference the final submission list, the 404 fix, the gold-rate content category and the redeploy prerequisite. |
| `INDEX_PAGES.txt` | Added second-audit note for the gold rate page and current status. |
| `NOINDEX_PAGES.txt` | Updated 404 and `/branches/manikonda` handling; 404 now has one `noindex` tag on the local build. |
| `CONSOLIDATION_REQUIRED.txt` | Updated Manikonda redirect note (404 directly; no redirect to a missing page). |
| `UPDATED_SITEMAP.xml` | Unchanged: 28 URLs, matches the current local sitemap, no Manikonda. |

Source files changed in this task:

- `app/layout.tsx` — removed homepage-only metadata from the root layout.
- `app/not-found.tsx` — added 404 title and description metadata.
- `next.config.ts` — replaced the `/branches/:slug` wildcard redirect with 5 verified branch redirects.

No gold-rate content was changed. No other website functionality was changed.

---

## 8. Recommended next steps (in order)

1. Owner reviews `OWNER_INFORMATION_REQUIRED.md` and confirms the phone number, addresses, hours, coordinates, photos, doorstep rules, WhatsApp numbers and GSC verification details.
2. Owner approves or rejects the proposed gold-rate title, description and optional copy changes.
3. Deploy the current build to Netlify and confirm the live domain serves it.
4. Re-run the live crawl and update `LIVE_URL_VALIDATION.csv`: expect 28/28 pages 200, 28-URL sitemap, fixed 404, `Organization`/`LocalBusiness` schema and working `/branches` redirects.
5. Add verified owner data and the GSC verification tag (in `lib/site.ts`, `lib/seo.ts`, `app/layout.tsx` as appropriate), then rebuild and redeploy.
6. Verify the GSC property, submit `sitemap.xml`, inspect the ready URLs, request indexing only for URLs not already indexed, and record results in the checklist.
7. After 30–60 days, review GSC indexing and query data; resolve any canonical or content issues found.

---

## 9. Limits of this report

- Live indexing status in Google is unknown. No Search Console property is verified and no Google index data was read.
- The live domain was crawled on 22 December 2026 and found to run an older build. Post-deploy checks are still required.
- Mobile rendering was checked through responsive viewport meta on all pages and earlier local browser checks, not by visually inspecting every page on a phone.
- No gold prices were invented and no real-time update was claimed.
- No ranking or AI citation is guaranteed.
