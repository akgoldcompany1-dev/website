# AK Gold Company — Deployment Ready Report

Date: 22 December 2026
Canonical host: `https://akgoldcompany.com`
Build: Next.js 15.5.29, local production build
Status: **Ready to deploy. Not deployed. No commit or push was made.**

---

## 1. Build status

| Check | Result | Detail |
|---|---|---|
| Production build | **PASS** | `bun run build` — compiled successfully, 39 static pages generated, exit 0. |
| Type checking | **PASS** | `tsc --noEmit` — exit 0. |
| Linting | **Not configured** | The project has no ESLint config or ESLint dependency. `next lint` asks to create a config and exits 1. The Next.js build lint/type stage completed without errors. No lint config was added, to avoid changing tooling outside this task. |
| Route validation | **PASS** | `indexing/validate-production.mjs` against the local production server: **69 passed, 0 failed** (2 host checks skipped on local). All 28 sitemap URLs return HTTP 200. |
| Structured data validation | **PASS** | JSON-LD parses on all 28 pages. Required types present: `Organization`, `WebSite`, `WebPage`, `Service`, `FAQPage`, `LocalBusiness` on all 5 branches. No `JewelryStore` and no `Product` on any page. |
| Sitemap validation | **PASS** | `/sitemap.xml` returns 200 with 28 URLs. The URL set matches the 18 static routes, 5 branches and 5 blog posts. No Manikonda URL. Snapshot is identical to `indexing/UPDATED_SITEMAP.xml`. |
| robots.txt validation | **PASS** | 200. Has `Disallow: /api/`, 12 named AI agent groups, `Sitemap:` and `Host:`. Snapshot in `indexing/deploy-package/robots.txt`. |
| 404 validation | **PASS** | Unknown URL and `/locations/manikonda` return 404, one `noindex` robots meta, title `Page not found \| AK Gold Company`, no canonical, no `og:url`, no `X-Robots-Tag`. |
| 410 validation | **PASS** | Both off-topic WordPress URLs return 410 with `X-Robots-Tag: noindex`. |

### Gold-rate metadata (Task 1)

Applied in `lib/content/services.ts` (gold-rate entry only):

- Title: `Gold Rate in Hyderabad: How It Is Set and Checked | AK Gold`
- Description: `Gold rates in Hyderabad change every working day. See how 22K, 24K and 18K rates are set, why buy-back rates differ, and call or WhatsApp for today's rate.`

Verified in the production HTML: title and description match, HTTP 200, robots `index, follow, max-image-preview:large`, self-referencing canonical. No gold price is displayed. `lib/gold-rates.ts` still has `publishedRates` set to `null` and `updatedOn` set to `null`.

Only the approved title and description were changed. The optional copy changes from the earlier proposal were not applied.

---

## 2. Files changed

### This deployment-preparation task

| File | Change |
|---|---|
| `lib/content/services.ts` | Applied approved gold-rate title and meta description. |
| `indexing/validate-production.mjs` | New post-deployment validation script (works on local and live URLs). |
| `indexing/deploy-package/README.md` | New deployment package manifest and instructions. |
| `indexing/deploy-package/sitemap.xml` | New snapshot of the generated 28-URL sitemap (identical to `UPDATED_SITEMAP.xml`). |
| `indexing/deploy-package/robots.txt` | New snapshot of the generated robots.txt. |
| `indexing/DEPLOYMENT_READY_REPORT.md` | This report. |

### Included in the deployment (from earlier indexing fixes, uncommitted)

Modified tracked files (24):

`app/about/page.tsx`, `app/contact/page.tsx`, `app/faq/page.tsx`, `app/layout.tsx`, `app/locations/[slug]/page.tsx`, `app/not-found.tsx`, `app/page.tsx`, `app/robots.ts`, `app/services/page.tsx`, `components/Footer.tsx`, `components/Hero.tsx`, `components/Logo.tsx`, `components/Nav.tsx`, `components/site/BranchCards.tsx`, `components/site/PageShell.tsx`, `components/site/TrackedActions.tsx`, `lib/content/branches.ts`, `lib/content/faqs.ts`, `lib/content/services.ts`, `lib/content/silver.ts`, `lib/routes.ts`, `lib/seo.ts`, `lib/site.ts`, `next.config.ts`.

New files and folders:

`app/doorstep-gold-buying-hyderabad/`, `app/doorstep-silver-buying-hyderabad/`, `app/llms-full.txt/`, `app/llms.txt/`, `app/privacy/`, `components/site/DoorstepEnquiry.tsx`, `components/site/DoorstepPageView.tsx`, `lib/content/doorstep.ts`, `indexing/`.

Production build output: `website/.next/` (268 MB, gitignored, rebuilt by Netlify).

---

## 3. Routes verified (local production build)

### 28 sitemap URLs — all HTTP 200

Each page has exactly one H1, one self-referencing canonical, one `robots` meta with `index, follow, max-image-preview:large`, one viewport meta, valid JSON-LD, and no `X-Robots-Tag`.

- Static (18): `/`, `/services`, `/sell-gold-hyderabad`, `/gold-buyers-in-hyderabad`, `/old-gold-buyers-hyderabad`, `/broken-gold-buyers-hyderabad`, `/gold-jewellery-buyers-hyderabad`, `/release-pledged-gold-hyderabad`, `/gold-rate-today-hyderabad`, `/silver-buyers-in-hyderabad`, `/doorstep-gold-buying-hyderabad`, `/doorstep-silver-buying-hyderabad`, `/locations`, `/faq`, `/about`, `/contact`, `/blog`, `/privacy`.
- Branches (5): `/locations/kukatpally`, `/locations/chanda-nagar`, `/locations/chinthal`, `/locations/beeramguda`, `/locations/punjagutta`.
- Blog (5): `/blog/selling-gold-without-bill-hyderabad`, `/blog/why-gold-buyers-deduct-making-charges`, `/blog/how-much-for-10-grams-of-gold-hyderabad`, `/blog/old-gold-vs-broken-gold-price-per-gram`, `/blog/selling-gold-documents-cash-limits-hyderabad`.

### Redirects and special routes

| Request | Result |
|---|---|
| `/branches/{kukatpally, chanda-nagar, chinthal, beeramguda, punjagutta}` | 308 → `/locations/<slug>` → 200 |
| `/branches` | 308 → `/locations` |
| `/branches/manikonda` | 404 directly (no redirect) |
| `/doorstep-gold-buying` | 308 → `/doorstep-gold-buying-hyderabad` |
| `/doorstep-silver-buying` | 308 → `/doorstep-silver-buying-hyderabad` |
| `/gold-rate` | 308 → `/gold-rate-today-hyderabad` |
| `/contact-us` | 308 → `/contact` |
| `/sell-gold` | 308 → `/sell-gold-hyderabad` |
| `/404-does-not-exist-akgold-test`, `/locations/manikonda` | 404, one `noindex` meta, title `Page not found \| AK Gold Company` |
| `/2024-diversity-equity-and-inclusion-report`, `/salesforce-integration-generates-hn-success-in-healthcare` | 410 + `X-Robots-Tag: noindex` |
| `/llms.txt`, `/llms-full.txt` | 200 |
| `GET /api/agentmail/send` | 405 |
| `/robots.txt` | 200, `Disallow: /api/`, AI agent groups present |
| `/sitemap.xml` | 200, 28 URLs, no Manikonda |

`LIVE_URL_VALIDATION.csv` and `FINAL_INDEXING_READINESS_REPORT.md` contain the earlier comparison with the live site.

---

## 4. Pre-deployment checklist (Task 4)

The live site still serves the older build, so these fixes are confirmed on the local production build and take effect on live after deployment.

| # | Issue on current live site | Fix in this deployment | Local evidence |
|---|---|---|---|
| 1 | `/silver-buyers-in-hyderabad` returns 404 | New silver buyers page is included | 200, canonical and schema valid |
| 2 | `/doorstep-gold-buying-hyderabad` returns 404 | New doorstep gold page is included | 200, canonical and schema valid |
| 3 | `/doorstep-silver-buying-hyderabad` returns 404 | New doorstep silver page is included | 200, canonical and schema valid |
| 4 | `/privacy` returns 404 | New privacy page is included | 200, canonical and schema valid |
| 5 | `JewelryStore` schema on live pages | Replaced with truthful `Organization` / `LocalBusiness` / `Service` / `FAQPage` schema | 0 `JewelryStore` matches on all 28 pages |
| 6 | `robots.txt` has no `/api/` disallow | `app/robots.ts` adds `Disallow: /api/` and AI agent groups | Verified in live local `/robots.txt` output |
| 7 | `/branches/*` redirects return 404 | `next.config.ts` has 5 explicit verified branch redirects plus `/branches` → `/locations` | 5/5 redirect to correct page and 200 |
| 8 | 404 page has two robots tags and homepage title | Root layout metadata removed; `not-found.tsx` sets its own title; Next.js adds one `noindex` | 404 has one `noindex` tag, correct title, no canonical or OG |

All 8 items are confirmed on the local production build. None is confirmed on live yet, because deployment has not happened.

---

## 5. Outstanding issues

1. **Live site runs the old build.** Earlier crawl (22 December 2026): live sitemap has 24 URLs; `/silver-buyers-in-hyderabad`, `/doorstep-gold-buying-hyderabad`, `/doorstep-silver-buying-hyderabad`, `/privacy` return 404; schema still uses `JewelryStore`; `/branches/*` redirects return 404; 404 has two robots tags and the homepage title; robots.txt lacks `Disallow: /api/`; `/llms.txt` and `/llms-full.txt` return 404. Deployment and a live re-check are required.
2. **Google Search Console is not verified.** The verification tag in `app/layout.tsx` is still a commented placeholder. No GSC data has been read. No page is confirmed indexed.
3. **Owner information is pending.** 8 items are requested in `OWNER_INFORMATION_REQUIRED.md` (official phone number, branch hours, coordinates, genuine photos, doorstep rules, WhatsApp numbers, Manikonda status, GSC/GA4/GBP details). No business details were invented.
4. **Linting is not configured.** There is no ESLint config or dependency in the project. Build type checking passes. Adding ESLint would change project tooling, so it was not added here.
5. **Gold-rate page copy wording.** The approved title and description are applied. The eyebrow still says `Live rate · Hyderabad`, the hero note says `Updated at the counter daily`, and the intro says `we publish the rate in force at each branch`. These are the optional copy changes proposed earlier and not yet approved. The page displays no price, but the owner may want to approve neutral wording.
6. **Post-deployment checks are still to run.** The live script, host redirects (`http` → `https`, `www` → non-`www`) and GSC steps depend on deployment.

---

## 6. Deployment instructions

Do not run these steps until the owner gives explicit approval.

### Preconditions

- Approve deployment of the current working tree.
- Confirm the target Netlify site is the one serving `https://akgoldcompany.com`.

### Steps

1. Build again from the current source:

   ```bash
   cd website
   bun run build
   ```

2. Check changes and commit only deployment source files. Do not commit `.next/`, `.env` or secrets.

3. Deploy using one of these routes:
   - **Git integration:** push the commit to the branch connected to Netlify. Netlify runs `bun run build` with `@netlify/plugin-nextjs` from `netlify.toml` (`publish = ".next"`, `NODE_VERSION = "22"`).
   - **Netlify CLI:** from `website/`, run `netlify deploy --build --prod` after linking the site.

4. Keep existing Netlify environment variables unchanged. Set `NEXT_PUBLIC_SITE_URL=https://akgoldcompany.com` if it is not already set.

5. Check the Netlify deploy log for a successful build and function deployment.

6. Run the post-deployment validation:

   ```bash
   cd website
   node indexing/validate-production.mjs https://akgoldcompany.com
   ```

   Expected result: **71 passed, 0 failed**.

7. Spot-check in a browser:
   - `https://akgoldcompany.com/gold-rate-today-hyderabad` — new title and description, no gold price.
   - `https://akgoldcompany.com/silver-buyers-in-hyderabad` — loads, not 404.
   - `https://akgoldcompany.com/branches/kukatpally` — goes to `/locations/kukatpally`.
   - `https://akgoldcompany.com/branches/manikonda` — 404 page.
   - `https://akgoldcompany.com/robots.txt` — has `Disallow: /api/`.
   - `https://akgoldcompany.com/sitemap.xml` — 28 URLs.

8. Update `LIVE_URL_VALIDATION.csv` with the post-deploy results. Only after that start Google Search Console steps in `GOOGLE_SEARCH_CONSOLE_SUBMISSION_LIST.txt` and `GOOGLE_SEARCH_CONSOLE_CHECKLIST.md`, and only after the property is verified.

---

## 7. Rollback instructions

1. **Fast rollback:** in Netlify, open **Deploys**, select the last deploy that worked, and choose **Publish deploy**. The previous version becomes live again.
2. **Source rollback:** if the deployment was committed, revert that commit (`git revert <commit>`) and push, or redeploy the previous commit from the Netlify Deploys list.
3. **What rollback restores:** the old 24-URL live build, including its known issues (4 pages returning 404, `JewelryStore` schema, old 404 metadata, missing branch redirects, robots.txt without `/api/` disallow and without AI agent groups).
4. **After any rollback:** re-run the validation script to record the actual live state. Do not claim the fixes are live until the validation passes on the restored deployment.

---

## 8. Post-deployment validation plan (Task 5)

Use `website/indexing/validate-production.mjs`. It accepts a base URL and runs read-only checks.

```bash
# Local production build
node indexing/validate-production.mjs http://127.0.0.1:3000

# Live site after deployment
node indexing/validate-production.mjs https://akgoldcompany.com
```

Coverage:

| Requirement | Covered by | Check |
|---|---|---|
| All 28 sitemap URLs | Script | Sitemap loc set equals 28 expected routes; every route returns 200 with valid metadata |
| HTTPS redirects | Script (live only) | `http://` → `https://` 301/308 |
| WWW to non-WWW redirects | Script (live only) | `https://www.` → `https://akgoldcompany.com` 301/308 |
| HTTP to HTTPS redirects | Script (live only) | Same check as HTTPS redirects |
| Branch redirects | Script | 5 `/branches/<slug>` → `/locations/<slug>` 308 and target 200; `/branches` → `/locations`; `/branches/manikonda` 404 |
| 404 handling | Script | Unknown URL and `/locations/manikonda` return 404, one `noindex` meta, correct title, no canonical or OG |
| 410 handling | Script | Both removed WordPress URLs return 410 with `X-Robots-Tag: noindex` |
| robots.txt | Script | 200, `Disallow: /api/`, Sitemap, AI agent groups |
| sitemap.xml | Script | 200, 28 URLs, exact set, no Manikonda |
| JSON-LD | Script | Every page has valid JSON-LD; no parse errors; no `JewelryStore` or `Product`; expected types present |
| Canonical URLs | Script | Exactly one canonical per page, self-referencing `https://akgoldcompany.com...` |
| Robots meta directives | Script | One `index, follow, max-image-preview:large` meta per valid page; one `noindex` meta on 404; no `X-Robots-Tag` on valid pages |

The script does not test Google indexing or ranking. Those need a verified Google Search Console property and can only be confirmed with GSC evidence.

---

## 9. Limits of this report

- All results above are from the local production build on 22 December 2026. The fixes are not yet live.
- No gold prices were invented and no real-time update is claimed.
- No business details were fabricated.
- No commit, push, deploy or production indexing change was made.
- Linting could not be run because the project has no lint setup.
