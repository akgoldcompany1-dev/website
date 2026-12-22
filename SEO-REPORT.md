# AK Gold Company — SEO / AEO / GEO Implementation Report

Date: 22 December 2026
Project: Next.js 15 App Router (static pages), deployed via Netlify.

## 1. Audit summary (before this change)

The existing site already had a strong base:

- Per-page titles, descriptions, canonical URLs, Open Graph and Twitter tags (`lib/seo.ts`).
- XML sitemap (`app/sitemap.ts`), robots (`app/robots.ts`), 308 redirects for legacy WordPress URLs, 410 for off-topic old posts.
- JSON-LD on every page: Organization, WebSite, WebPage, BreadcrumbList, FAQPage, Service, Article and one LocalBusiness per branch.
- Five verified branch pages under `/locations/<slug>` with unique copy, Telugu sections and branch FAQs.
- Gold and silver service pages, guides (blog), FAQ page, contact and about pages.
- Conversion tracking: call clicks, WhatsApp clicks, direction clicks and form submissions (GTM + Google Ads conversion on calls, optional GA4).
- Floating WhatsApp/call buttons, mobile action bar, enquiry popup and inline enquiry forms.

Gaps found and fixed:

| # | Gap | Fix |
|---|-----|-----|
| 1 | Organization and branch schema used `JewelryStore`, which describes a jewellery retailer, not a gold and silver buyer. | Changed to `Organization` (root) and `LocalBusiness` (branches), with `knowsAbout` and `makesOffer` that state gold buying, silver buying and doorstep buying. |
| 2 | Schema offered gold only; silver and doorstep service were missing. | Offers now cover old gold, broken gold, gold coins, pledged gold, silver, doorstep gold and doorstep silver. |
| 3 | No `/llms.txt` or `/llms-full.txt` for AI answer engines. | Added both as generated routes, built from the site's data files. |
| 4 | robots.txt allowed everything but did not name AI crawlers and did not block `/api/`. | Named the main AI agents explicitly, disallowed `/api/`. |
| 5 | No doorstep gold or silver pages, although doorstep buying is a stated service. | Added `/doorstep-gold-buying-hyderabad` and `/doorstep-silver-buying-hyderabad` with process, coverage by branch, FAQs, JSON-LD and a tracked doorstep request form. |
| 6 | `/branches/<area>` (brief's example URLs) returned 404. | 308 redirects to `/locations/<area>`; no duplicate branch pages. |
| 7 | No privacy page, although the site uses analytics and WhatsApp forms. | Added `/privacy` describing exactly how forms, WhatsApp and analytics are handled. |
| 8 | About page, footer, home metadata described the business as gold-only. | Updated to "gold and silver buying company". |
| 9 | No doorstep or silver questions in the main FAQ. | Added two FAQs (doorstep selling, silver buying). |
| 10 | Services page did not mention doorstep service. | Added a doorstep section linking both new pages. |

## 2. Files changed

Modified:
- `lib/seo.ts` — truthful Organization / LocalBusiness schema, offers, knowsAbout, contactPoint, subOrganization.
- `lib/site.ts` — doorstep pages added to `servicePages` (drives nav, footer, home, branch pages).
- `lib/routes.ts` — doorstep and privacy routes in sitemap; `lastUpdated` = 2026-12-22.
- `app/robots.ts` — explicit AI crawler rules, `/api/` disallowed.
- `next.config.ts` — redirects for `/branches`, `/branches/:slug`, `/doorstep-gold-buying`, `/doorstep-silver-buying`.
- `app/layout.tsx`, `app/page.tsx`, `app/about/page.tsx` — metadata and copy updated for gold + silver + doorstep.
- `components/Footer.tsx` — gold and silver description, Privacy link, "Gold & Silver Buyers" line.
- `components/Nav.tsx`, `components/Logo.tsx`, `components/Hero.tsx` — entity microcopy and alt text now say gold and silver buyers; home H1 unchanged.
- `app/services/page.tsx` — doorstep section.
- `lib/content/faqs.ts` — two new FAQs in the first pass; a new group "Gold, silver and AK Gold Company" with nine direct-answer FAQs in the second pass (35 on `/faq`). Phone and email in the contact answer read from `lib/site.ts`.
- `app/faq/page.tsx` — title, description, keywords, H1, intro and WebPage schema now cover gold and silver.
- `lib/content/silver.ts` — two new FAQs (where to sell old silver; doorstep silver); doorstep internal link.
- `lib/content/branches.ts` — branch meta titles now "Gold & Silver Buyers in …"; descriptions and intros mention silver.
- `lib/content/services.ts` — doorstep internal link.
- `app/locations/[slug]/page.tsx` — branch keywords (gold, old gold, silver, sell gold, near me) and branch-aware CTA copy.
- `components/site/PageShell.tsx`, `components/site/BranchCards.tsx`, `app/contact/page.tsx` — `data-branch` attributes on branch cards and CTA links.
- `components/site/TrackedActions.tsx` — every tracked click now sends a `branch` value when known (from `data-branch` or the `/locations/<slug>` path).
- `app/llms.txt/route.ts`, `app/llms-full.txt/route.ts` — FAQ headings and summary text reflect the new content.

New:
- `lib/content/doorstep.ts` — copy for both doorstep pages.
- `components/site/DoorstepEnquiry.tsx` — doorstep request form (WhatsApp, tracked as `generate_lead` with `method: doorstep_enquiry` and `metal`).
- `components/site/DoorstepPageView.tsx` — shared page layout with coverage grid, FAQ, JSON-LD.
- `app/doorstep-gold-buying-hyderabad/page.tsx`
- `app/doorstep-silver-buying-hyderabad/page.tsx`
- `app/llms.txt/route.ts`, `app/llms-full.txt/route.ts`
- `app/privacy/page.tsx`
- `SEO-REPORT.md` (this file)

## 3. Structured data (verified on the production build)

| Page | JSON-LD types |
|------|---------------|
| `/` | WebPage, BreadcrumbList, FAQPage, Organization, WebSite |
| `/doorstep-gold-buying-hyderabad` | WebPage, BreadcrumbList, Service, FAQPage, Organization, WebSite |
| `/doorstep-silver-buying-hyderabad` | WebPage, BreadcrumbList, Service, FAQPage, Organization, WebSite |
| `/silver-buyers-in-hyderabad` | WebPage, BreadcrumbList, Service, FAQPage, Organization, WebSite |
| `/locations/kukatpally` | WebPage, BreadcrumbList, LocalBusiness, FAQPage, Organization, WebSite |
| `/locations`, `/services`, `/faq`, `/privacy`, `/contact`, `/about` | WebPage, BreadcrumbList (+ FAQPage on `/faq`), Organization, WebSite |

Not invented: no ratings, reviews, opening hours, geo coordinates, awards or photos in schema. Branch `hasMap` uses the Google Maps search link for the branch address.

## 4. Testing and validation

- `bun run build` passes (typecheck, lint, 39 static pages generated).
- Production server started on 127.0.0.1:3000. All checked URLs returned 200: `/`, `/faq`, `/silver-buyers-in-hyderabad`, all five `/locations/<slug>`, `/locations`, `/contact`, both doorstep pages, `/privacy`, `/llms.txt`, `/llms-full.txt`, `/sitemap.xml`, `/robots.txt`.
- `/branches/kukatpally` returns 308 to `/locations/kukatpally`.
- Checked 14 routes on the production server: one `h1` each, every JSON-LD block parses, no `JewelryStore`. FAQ counts in schema: home 6, `/faq` 35, silver 10, each branch 4, each doorstep page 6, `/gold-buyers-in-hyderabad` 7.
- Sitemap has 28 URLs and includes the two doorstep pages and `/privacy`.
- Browser check on the production build (Chromium, mobile width): `/faq` and `/doorstep-gold-buying-hyderabad` render with the new text; no console errors. The existing enquiry popup still opens on first visit.
- Doorstep gold form test: empty submit shows four validation messages and opens nothing. With test values, the form opens the `wa.me/916300869381` link with the request text, shows the "Thank you" state, and pushes one `generate_lead` event with `method: doorstep_enquiry`, `metal: gold` and `page_path`. `window.open` was stubbed for the test, so no external tab opened.
- Not checked: the live domain (no deploy), Google Rich Results Test, the other forms in a browser, and payment or messaging delivery inside WhatsApp.

## 5. Answer coverage for the brief's questions

| Question in the brief | Where it is answered |
|---|---|
| Where can I sell old gold in Hyderabad? / Who buys old gold jewellery in Hyderabad? | `/faq` (group "Gold, silver and AK Gold Company"), `/old-gold-buyers-hyderabad`, `/gold-buyers-in-hyderabad`, home |
| Where can I sell broken gold ornaments? / Can I sell used gold jewellery? / Can I sell damaged gold jewellery? | `/faq`, `/broken-gold-buyers-hyderabad`, `/gold-jewellery-buyers-hyderabad` |
| How is old gold valued? / Can I sell gold without an original bill? | `/faq` (price and purity groups), `/sell-gold-hyderabad`, `/blog/selling-gold-without-bill-hyderabad` |
| How can I find gold buyers near me? | `/gold-buyers-in-hyderabad` (comparison guide), `/locations`, each `/locations/<slug>` |
| Can I sell gold from home in Hyderabad? / Which branches buy gold? | `/faq`, both doorstep pages, each branch page |
| Where can I sell old silver? / Who buys old silver articles? / How is silver valued? / Can I sell broken silver ornaments? / Doorstep silver? | `/silver-buyers-in-hyderabad` (10 FAQs), `/doorstep-silver-buying-hyderabad`, `/faq` |
| What is AK Gold Company? / What does it buy? / Where are the branches? / Does it offer doorstep service? / How do I contact it? | `/faq`, `/about`, `/contact`, `/locations`, `/llms.txt`, Organization schema |

## 6. Analytics dashboard

The code sends four events to GTM (`GTM-TFSJHMH8`) and GA4: `phone_click`, `whatsapp_click`, `directions_click` and `generate_lead`. Each event carries `page_path`, `link_url` where relevant, `branch` (when the click is on a branch card or branch page), and for forms `method` and `metal`. No customer details (name, mobile, pincode) are sent to analytics.

To build the dashboard in GA4 (after setting `NEXT_PUBLIC_GA4_ID`):

1. Admin > Data display > Custom definitions: create event-scoped dimensions for `method`, `metal`, `branch` and `location`.
2. Admin > Events: mark `generate_lead` as a key event. Leave `phone_click` as an Ads conversion only if the existing Google Ads "Contact" tag in `lib/analytics.ts` is the single source for call conversions.
3. Reports > Engagement > Events: filter to the four events; break down by `branch`, `method` and `metal`.
4. Explore > Free form: rows = `page_path` (or `branch`), columns = event name, values = event count. This shows calls, WhatsApp, directions and enquiries per branch and per page.
5. Acquisition > Traffic acquisition: filter `Session default channel group = Organic Search` for organic sessions; link Search Console for impressions, clicks, queries and positions.
6. AI referrals: in Traffic acquisition, filter `Session source` contains `chatgpt.com`, `perplexity.ai`, `copilot.microsoft.com`, `gemini.google.com` or `claude.ai`.
7. Google Business Profile: Performance > Calls, Direction requests and Website clicks per branch profile. These numbers sit outside GA4 and must be read per branch.

GTM note: do not add a second Google Ads call conversion tag inside GTM for `phone_click`; the conversion is already sent from `lib/analytics.ts` and would count twice.

## 7. Remaining issues / business information needed from the owner

1. **Manikonda** is listed as a target locality in the brief, but there is no verified branch there. No Manikonda page was created. Provide a verified branch address and phone, or confirm which branch serves Manikonda, before a page is added.
2. **Phone number**: the site uses +91 63008 69381; the old WordPress site published +91 95816 32666 (noted in `lib/site.ts`). The number must match the Google Business Profile.
3. **Opening hours** per branch are not confirmed. They are not published and not in schema. Provide verified hours to add `openingHoursSpecification`.
4. **Geo coordinates** for branches are not stored; add verified coordinates to schema when confirmed.
5. **Branch photographs** are not available. Pages state that photos are being added; schema has no branch image.
6. **Doorstep details** — visit charge, maximum distance from each branch, and whether payment happens on the visit or at the branch. Pages currently say these are confirmed when the visit is requested.
7. **Social media profiles** are unknown, so Organization schema has no `sameAs`.
8. **Google Search Console** verification is still a placeholder in `app/layout.tsx`.
9. **GA4** loads only when `NEXT_PUBLIC_GA4_ID` is set in the hosting environment.
10. **Google Business Profiles**: one profile per branch, with NAP matching `lib/site.ts`. This is outside the codebase.

## 8. Deployment

1. Set `NEXT_PUBLIC_GA4_ID` in Netlify environment variables (optional, for GA4).
2. Add the Google Search Console verification tag in `app/layout.tsx`.
3. Run `bun run build` and deploy (Netlify build command is already `bun run build`).
4. After deploy, open `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt` and submit the sitemap in Search Console.
5. Run Google Rich Results Test on the home page, one branch page and one doorstep page.

## 9. 30 / 60 / 90-day roadmap

Days 1–30 (foundation)
- Provide the missing business data in section 5; update `lib/site.ts` and `lib/seo.ts` once.
- Verify Search Console, submit sitemap, set GA4 ID.
- Create or claim one Google Business Profile per branch with matching name, address and phone.

Days 31–60 (local authority)
- Add photographs to branches (real photos only).
- Post the doorstep pages on social/WhatsApp and link them from GBP where allowed.
- Publish guides for silver selling and doorstep gold selling.
- Check Search Console queries per branch and update titles if needed.

Days 61–90 (AEO/GEO growth)
- Track AI referral traffic in GA4 (chatgpt.com, perplexity.ai, copilot.microsoft.com, gemini.google.com).
- Add FAQ content based on real customer questions and Search Console queries.
- Review conversion events (call, WhatsApp, directions, form, doorstep) by page in GA4/GTM.
- Add remaining locality pages only where a verified branch exists.
