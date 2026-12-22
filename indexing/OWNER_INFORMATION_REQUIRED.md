# AK Gold Company — Owner Information Required

Date: 22 December 2026
Prepared for: Business owner / authorised manager
Purpose: confirm facts that are missing, conflicting or unverified on the website.

**Rule used on the website:** missing or unconfirmed facts are not published and are not added to structured data. No phone number, address, hour, coordinate, photo, coverage rule or rating has been guessed.

Please answer each section below. You can reply in the "Owner answer" space or send a voice note / email.

---

## 1. Official business phone number

**Current state — conflict, not resolved:**

- The website, schema and all five branch pages use **+91 63008 69381** (single number for all branches).
- The old WordPress site published **+91 95816 32666**.

The website has **not selected** between these numbers. Do not treat either one as confirmed until you tell us which is official.

**Please confirm:**

- [ ] Official primary phone number: ____________________________
- [ ] Does each branch have its own phone number? Yes / No
  - If yes, list each branch number below.
- [ ] Which number is shown on each Google Business Profile? ____________________________
- [ ] Which number is the official WhatsApp number? ____________________________
- [ ] Should the other number be removed from all pages, schema and ads? Yes / No

**Why it matters:** the number must match the Google Business Profiles and all page/schema data. Used in `Organization`, `LocalBusiness`, `Service` schema, header, footer, call buttons and contact page. Once confirmed, it is changed in one place in `lib/site.ts`.

---

## 2. Branch-wise addresses

**Current state on the website (already published; please confirm each is current and complete):**

| Branch | Current address on site | Pin code | Confirm correct? | Corrections |
|---|---|---|---|---|
| Kukatpally | Opposite ISKCON Temple, Kamalaprasanna Nagar, Allwyn Colony, Kukatpally | 500072 | [ ] Yes / [ ] No | |
| Chanda Nagar | Door No. 130/1, Opposite HDFC Bank, Gangaram, Chanda Nagar | 500050 | [ ] Yes / [ ] No | |
| Chinthal | Dee Nagar, Chinthal, Quthbullapur | 500054 | [ ] Yes / [ ] No | |
| Beeramguda | Ramchandra Reddy Nagar, Beeramguda | 502032 | [ ] Yes / [ ] No | |
| Punjagutta | 6-3-709, 1st Floor, Punjagutta Officers Colony | 500016 | [ ] Yes / [ ] No | |

**Also confirm:**

- [ ] Are these still the exact counter addresses (floor, building, door number, landmark)? Yes / No
- [ ] Does a **Manikonda** branch exist today? Yes / No
  - If **yes**: send exact address, landmark, pin code, phone, opening hours, coordinates and real photos. The page will be created only after verification.
  - If **no**: Manikonda stays out of the sitemap and no branch page is created.

---

## 3. Branch opening hours

**Current state:** not published. The site says "Call to confirm today's timings" and "Timings differ by branch."

**Please provide day-wise hours for each branch:**

| Branch | Mon | Tue | Wed | Thu | Fri | Sat | Sun | Lunch break | Weekly off | Holiday closures |
|---|---|---|---|---|---|---|---|---|---|---|
| Kukatpally | | | | | | | | | | |
| Chanda Nagar | | | | | | | | | | |
| Chinthal | | | | | | | | | | |
| Beeramguda | | | | | | | | | | |
| Punjagutta | | | | | | | | | | |

- [ ] Are the hours the same for all branches? Yes / No
- [ ] Any special hours for festivals or month-end? ____________________________

**Why it matters:** shown on branch pages and added to `LocalBusiness` schema (`openingHoursSpecification`) only after you confirm.

---

## 4. Branch coordinates

**Current state:** no latitude or longitude in schema. Each branch has a Google Maps search link and a directions link only.

**Please provide for each branch:**

| Branch | Latitude | Longitude | Exact entrance note (floor, gate, lane) |
|---|---|---|---|
| Kukatpally | | | |
| Chanda Nagar | | | |
| Chinthal | | | |
| Beeramguda | | | |
| Punjagutta | | | |

- [ ] You can send the exact Google Maps pin link for each branch instead of numbers. Provided: Yes / No
- [ ] Confirm the pin marks the actual entrance, not only the street. Yes / No

**Why it matters:** used for schema `geo` and accurate directions. Wrong or guessed coordinates are worse than none.

---

## 5. Genuine branch photographs

**Current state:** pages use general editorial images of gold and jewellery. They are not presented as branch photos. No branch page claims a photo of its own counter.

**Please provide for each branch:**

- [ ] Exterior photo showing the shop/office and signboard
- [ ] Entrance / entrance path photo
- [ ] Counter or interior photo
- [ ] Signboard or logo photo (optional)
- [ ] At least 2–3 real photos per branch, taken recently

For each photo, please state:

| Branch | File / link | What it shows | Date taken | Permission to use on website and Google Business Profile |
|---|---|---|---|---|
| | | | | Yes / No |

**Rules:** no stock photos as branch photos, no photos of other businesses, no customer faces without written permission. Photos will be added to the branch page and `LocalBusiness` schema only after verification.

---

## 6. Doorstep service coverage

**Current state:** both doorstep pages describe the service carefully. They say coverage and any visit charge are confirmed on request. They state that pledged gold is handled at branches only.

**Please confirm the actual rules:**

- [ ] Areas / pin codes covered for doorstep gold buying: ____________________________
- [ ] Areas / pin codes covered for doorstep silver buying: ____________________________
- [ ] Is coverage decided by the nearest branch? Which branch covers which areas? ____________________________
- [ ] Maximum distance or travel limit from a branch: ____________________________
- [ ] Is there a visit charge? Yes / No. If yes, amount: ________ and is it adjusted in the sale? Yes / No
- [ ] Minimum quantity or value for a doorstep visit: ____________________________
- [ ] Payment at doorstep: Cash / UPI / Bank transfer / Cheque / Other: ____________________________
- [ ] Payment timing at doorstep: on completion / within X hours / next day: ____________________________
- [ ] Who attends the visit (staff role, ID shown)? ____________________________
- [ ] Safety and ID process at the doorstep (customer ID, two staff, verification): ____________________________
- [ ] Days and hours for doorstep visits: ____________________________
- [ ] Is doorstep service available for both gold and silver everywhere listed above? Yes / No
- [ ] Are pledged-gold transactions kept at branches only? Yes / No

**Why it matters:** used on `/doorstep-gold-buying-hyderabad`, `/doorstep-silver-buying-hyderabad`, their FAQs and schema. Until confirmed, the pages keep cautious wording and are listed as "requires owner verification" for Search Console.

---

## 7. Official WhatsApp numbers

**Current state:** all WhatsApp links use `+91 63008 69381` (`wa.me/916300869381`), the same number as the website phone.

**Please confirm:**

- [ ] Official WhatsApp number for general enquiries: ____________________________
- [ ] Official WhatsApp number for doorstep visits: ____________________________
- [ ] Is it a WhatsApp Business account? Yes / No
- [ ] Is the number the same for all branches? Yes / No
- [ ] Who monitors WhatsApp and during what hours? ____________________________
- [ ] Is the old number (+91 95816 32666) still used on WhatsApp? Yes / No
- [ ] Any number that should be removed from the site? ____________________________

**Why it matters:** click tracking uses the same number. The official number must match the phone number and Google Business Profile.

---

## 8. Google Search Console verification details

**Current state:**

- The GSC verification tag is still a placeholder (commented out) in `app/layout.tsx`.
- No GSC property is verified, so no indexing data can be seen.
- GTM (`GTM-TFSJHMH8`) and Google Ads (`AW-18626517686`) are present. GA4 loads only if `NEXT_PUBLIC_GA4_ID` is set.

**Please provide / confirm:**

- [ ] Who owns or will own the Search Console account (Google email): ____________________________
- [ ] Preferred verification method:
  - [ ] **Domain property** (recommended) — add a DNS TXT record at the domain registrar. This covers `http`, `https`, `www` and non-www.
  - [ ] **URL-prefix property** — `https://akgoldcompany.com/` — add an HTML tag to the website. Send the exact verification token from Google.
- [ ] Can you add a DNS TXT record at the registrar? Yes / No. Who has access? ____________________________
- [ ] If using the HTML tag method, paste the verification string: `google-site-verification=...`
- [ ] Has a Search Console property already been verified for this domain by someone else? Yes / No
- [ ] GA4 Measurement ID (optional): `G-...` ____________________________
- [ ] Google Business Profile links for the 5 branches (optional, for NAP consistency):
  - Kukatpally: ____________________________
  - Chanda Nagar: ____________________________
  - Chinthal: ____________________________
  - Beeramguda: ____________________________
  - Punjagutta: ____________________________

**After you provide the token:** it is added once in `app/layout.tsx` (or the DNS record is added at the registrar), the site is redeployed, and verification is completed in Search Console. Do not send the token publicly; send it only to the website owner/developer.

---

## 9. Optional extras (not blocking, useful for consistency)

- [ ] Legal entity name and registration details (if any): ____________________________
- [ ] Official social media profile links (for schema `sameAs`): ____________________________
- [ ] Branch-specific Google Maps place links: ____________________________
- [ ] Any awards, certifications or trade memberships that can be publicly verified: ____________________________
- [ ] Should customer reviews/ratings shown on the site be kept or removed? ____________________________

Do not send customer personal data. Reviews must be genuine and verifiable before publication.

---

## Sign-off

- Owner / authorised manager name: ____________________________
- Role: ____________________________
- Date: ____________________________
- Contact for follow-up: ____________________________
