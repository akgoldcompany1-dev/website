# AK Gold Company — SEO Phase 2 Implementation Report

Date: 22 December 2026. No commit, push or deploy performed. All changes are local.

## Modified files

1. `lib/content/services.ts`
   - Added a "Who this service fits" section to old gold, broken gold and gold jewellery pages to differentiate intent.
   - Added `/gold-buyers-in-hyderabad` to broken gold related links.
2. `lib/content/blog.ts`
   - Aligned the making-charges article H1/title to its search intent: "Why Gold Buyers Deduct Making Charges".
   - Added links from that article to old gold, broken gold, comparison guide and Kukatpally branch.
   - Added comparison guide link to two other blog posts.
3. `app/gold-buyers-in-hyderabad/page.tsx`
   - Title set to "Compare Gold Buyers in Hyderabad: What to Ask | AK Gold".
   - Added contextual link to `/services` and added `/services` to related links and a button.
4. `app/services/page.tsx`
   - Title set to "Gold Buying Services in Hyderabad | AK Gold Company".
   - Added "Which service fits your item?" section linking to old/broken/jewellery/comparison pages.
   - Added 6 FAQs and rendered them with FaqList.
   - Added FAQPage and ItemList structured data.
   - Added RelatedLinks to comparison guide, FAQ, blog and contact.
5. `app/page.tsx`
   - Added contextual link to `/gold-buyers-in-hyderabad` on the homepage.
6. `components/Footer.tsx`
   - Added footer link to `/gold-buyers-in-hyderabad`.

## Safety checks

- No pages deleted, merged, redirected or noindexed.
- Canonical URLs unchanged.
- No Product or JewelryStore schema introduced.
- No branch, review, price, hours or owner data invented.

## Validation results

- TypeScript check (`tsc --noEmit`): passed, 0 errors.
- Production build (`next build`): passed; all 28 routes prerendered.
- Local validator (`validate-production.mjs http://127.0.0.1:3000`): 69 passed, 0 failed (2 host redirects skipped locally).
- Verified new titles, FAQPage + ItemList schema, and contextual links on affected pages via local HTML.

## Not done (requires approval)

- Commit, push or deploy.
- Google Search Console verification and sitemap submission.
- Content edits beyond those listed above.