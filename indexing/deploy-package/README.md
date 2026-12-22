# AK Gold Company — Deployment Package

Prepared: 22 December 2026

Status: **prepared, not deployed**. No commit, push, or deploy was made.

## Package contents

| Item | Location | Notes |
|---|---|---|
| Updated source code | `website/` working tree | 24 modified tracked files plus new files from the indexing fixes. Not committed yet. |
| Production build | `website/.next/` | Built locally with Next.js 15.5.29. 39 static pages. Gitignored; Netlify rebuilds it from source with `bun run build`. |
| Sitemap | `indexing/deploy-package/sitemap.xml` (snapshot) and `app/sitemap.ts` (generator) | 28 URLs, no Manikonda. Snapshot is identical to `indexing/UPDATED_SITEMAP.xml`. |
| robots.txt | `indexing/deploy-package/robots.txt` (snapshot) and `app/robots.ts` (generator) | `Disallow: /api/`, 12 named AI agent groups, `Sitemap:` and `Host:` set to `https://akgoldcompany.com`. |
| Structured data | `lib/seo.ts` and `components/site/JsonLd.tsx` | Generated in each page's HTML. Uses `Organization`, `WebSite`, `WebPage`, `LocalBusiness`, `Service`, `FAQPage` and `BreadcrumbList`. No `JewelryStore` or `Product`. |
| Redirect configuration | `next.config.ts` and `middleware.ts` | `next.config.ts`: 308 permanent redirects for verified branches, legacy pages and draft routes. `middleware.ts`: 410 Gone for the two off-topic WordPress URLs. |
| Gold-rate metadata | `lib/content/services.ts` | Approved title and description applied. Page stays indexable. No gold prices are published. |
| Post-deployment validation | `indexing/validate-production.mjs` | One command checks all 28 URLs, redirects, 404/410, robots, sitemap, schema, canonicals and robots meta. |

## Source files in this deployment (uncommitted)

Modified tracked files:

`app/about/page.tsx`, `app/contact/page.tsx`, `app/faq/page.tsx`, `app/layout.tsx`, `app/locations/[slug]/page.tsx`, `app/not-found.tsx`, `app/page.tsx`, `app/robots.ts`, `app/services/page.tsx`, `components/Footer.tsx`, `components/Hero.tsx`, `components/Logo.tsx`, `components/Nav.tsx`, `components/site/BranchCards.tsx`, `components/site/PageShell.tsx`, `components/site/TrackedActions.tsx`, `lib/content/branches.ts`, `lib/content/faqs.ts`, `lib/content/services.ts`, `lib/content/silver.ts`, `lib/routes.ts`, `lib/seo.ts`, `lib/site.ts`, `next.config.ts`.

New files:

`app/doorstep-gold-buying-hyderabad/`, `app/doorstep-silver-buying-hyderabad/`, `app/llms-full.txt/`, `app/llms.txt/`, `app/privacy/`, `components/site/DoorstepEnquiry.tsx`, `components/site/DoorstepPageView.tsx`, `lib/content/doorstep.ts`, `indexing/`.

## Deployment instructions (Netlify)

Do these steps only after explicit approval.

1. Confirm the local build is current: in `website/`, run `bun run build`.
2. Review `git status` and commit the deployment source files. Do not commit `.next/`, `.env` or secrets.
3. Push the commit to the branch connected to the Netlify site, or run `netlify deploy --build --prod` from `website/` with the Netlify CLI. `netlify.toml` already sets:
   - build command `bun run build`
   - publish directory `.next`
   - plugin `@netlify/plugin-nextjs`
   - `NODE_VERSION=22`
4. Keep existing Netlify environment variables (including AgentMail keys if set). Set `NEXT_PUBLIC_SITE_URL=https://akgoldcompany.com` if it is not already set.
5. Wait for the Netlify deploy to finish and check the deploy log for build errors.
6. Run the post-deployment validation:

   ```bash
   cd website
   node indexing/validate-production.mjs https://akgoldcompany.com
   ```

   Expected result: 71 passed, 0 failed.

7. Confirm in a browser that `https://akgoldcompany.com/gold-rate-today-hyderabad` shows the new title and description and no gold price.

## Rollback

If the deployment causes a problem:

1. In Netlify, open **Deploys**, select the last deploy that worked, and choose **Publish deploy**. This restores the previous live version immediately.
2. If the source must match the rollback, revert the deployment commit (`git revert <commit>`) and push, or redeploy the previous commit from Netlify.
3. Note: the previous live version is the old 24-URL build. Rolling back restores its known issues (4 missing pages, `JewelryStore` schema, old 404 metadata, missing branch redirects, robots.txt without `/api/` disallow).
