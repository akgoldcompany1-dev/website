import { site } from "@/lib/site";

/**
 * Gold-selling FAQs. These replace the financial-planning content that was on
 * the live WordPress /faq/ page. Answers avoid legal or tax certainty: where a
 * rule can change, the copy says so and points to the reader's CA.
 */

export type Faq = { q: string; a: string; group: string };

export const faqs: Faq[] = [
  {
    group: "Before you visit",
    q: "Do I need a bill to sell gold in Hyderabad?",
    a: "No. We buy gold without a bill after verifying purity with a non-destructive test. What we do need is a government photo ID — Aadhaar, PAN, voter ID or driving licence — because identity verification is required by law for gold purchases. If you have the original bill or hallmark certificate, bring it; it speeds up verification but does not change the price.",
  },
  {
    group: "Before you visit",
    q: "What documents should I bring?",
    a: "A government photo ID, the gold itself, and any bill or hallmark certificate you have. PAN is required where the transaction size requires it under income-tax rules. If you are selling on behalf of a family member, bring their ID and a short written authorisation.",
  },
  {
    group: "Before you visit",
    q: "Do I need an appointment?",
    a: "No. All five branches accept walk-ins. For a large collection — several sets, or more than 100 grams — call ahead so a staff member can set aside time at the counter instead of handling it between visitors.",
  },
  {
    group: "Before you visit",
    q: "Can I sell gold that is not in my name on the bill?",
    a: "Yes, if you can establish that the gold is yours to sell. Bills are not proof of ownership in any case, since most old gold has none. If the jewellery belongs to a family member, bring their ID and a short signed authorisation.",
  },
  {
    group: "Price and valuation",
    q: "How is the price of my gold calculated?",
    a: "Weight in grams × purity × today's per-gram rate for that purity, less any deduction we state before you agree. Purity is the tested reading, not the hallmark stamp. For example, 8 grams of 22K at a stated rate of ₹1,000 per gram would be ₹8,000 before deduction — the actual rate is whatever is in force on the day you visit.",
  },
  {
    group: "Price and valuation",
    q: "Why do gold buyers deduct making charges?",
    a: "Making charges are what a jeweller added when the piece was sold, not a property of the metal. When you sell, you are paid for gold content, so the original making charge is not recoverable. What matters is that the per-gram rate and any deduction are stated upfront rather than buried in a single round figure.",
  },
  {
    group: "Price and valuation",
    q: "Is the valuation free?",
    a: "Yes. Weighing, purity testing and the calculation are free at every branch, and there is no obligation to sell after the valuation. You can take your gold home.",
  },
  {
    group: "Price and valuation",
    q: "Does damage reduce the value of my gold?",
    a: "Not per gram at the same purity. A broken chain contains the same gold as an intact one, and both are eventually melted. The only legitimate difference is purity: repairs, soldered joints or mixed-metal clasps can lower the tested reading, and you should be shown that reading.",
  },
  {
    group: "Price and valuation",
    q: "Is it better to sell coins or jewellery?",
    a: "Coins and bars are usually faster to value because their purity is more consistent. Jewellery often contains solder and mixed-metal components, so the tested purity can vary between items. Per gram of the same purity, there is no difference in what you are paid.",
  },
  {
    group: "Price and valuation",
    q: "Can I sell only part of a set?",
    a: "Yes. Each item is weighed and valued separately, so you can sell one bangle from a set of four and keep the rest.",
  },
  {
    group: "Purity and testing",
    q: "Will you buy gold without a hallmark certificate?",
    a: "Yes. Hallmarking is useful evidence of the purity at manufacture, but it is not a requirement and it does not override what the metal reads today. We test the item and price it on the result.",
  },
  {
    group: "Purity and testing",
    q: "How is purity tested — will it damage my jewellery?",
    a: "The test used at the counter is non-destructive. Nothing is cut, filed or melted during a valuation, so a piece you decide not to sell goes home in the condition it arrived.",
  },
  {
    group: "Purity and testing",
    q: "Will you buy gold with stones or enamel?",
    a: "Yes. Stones, beads, enamel and kundan work are removed or assessed separately, and only the gold content is paid for. Stones are returned to you, and if one appears to have independent value we will tell you so you can have it valued separately.",
  },
  {
    group: "Payment and paperwork",
    q: "How long does the process take?",
    a: "A typical visit takes 15–30 minutes: weighing, testing, calculation and payment. Bank transfers may take slightly longer to reflect. Pledged-gold settlements can take longer because the lender has to confirm the closure amount.",
  },
  {
    group: "Payment and paperwork",
    q: "Is there a limit on cash payment?",
    a: "Cash receipts above ₹2 lakh are restricted under Section 269ST of the Income Tax Act, so larger amounts are paid by bank transfer, UPI or cheque in your name. Tax rules can change and their application depends on your situation — please confirm the current threshold with your chartered accountant, and we will follow the same rule at the counter.",
  },
  {
    group: "Payment and paperwork",
    q: "How will I be paid?",
    a: "Cash within legal limits, or bank transfer, UPI or cheque in your name. We confirm the method before you agree, and payment is made the same day.",
  },
  {
    group: "Payment and paperwork",
    q: "Do you charge a commission?",
    a: "No separate commission is added at the end. Our margin sits inside the per-gram buy-back rate we quote, which is the number you should ask for and compare. Any other deduction is stated in rupees before you decide.",
  },
  {
    group: "Pledged gold",
    q: "Can you help release my pledged gold?",
    a: "Yes. Bring the pledge documents and the latest statement, and we will confirm the closure amount with your lender, value the gold and settle the loan as part of buying it. We are a gold buyer, not a lender or a financial adviser, and we cannot act as your legal representative.",
  },
  {
    group: "Pledged gold",
    q: "What if the gold is worth less than the loan?",
    a: "Then selling will not clear the debt and you would still owe the difference. We tell you this before anything is agreed, so you can compare it with the cost of redeeming and keeping the jewellery.",
  },
  {
    group: "Pledged gold",
    q: "Can I sell gold that is still pledged?",
    a: "Only once it is released to you, or with the lender's agreement to settle directly. The jewellery belongs to the lender until the loan is closed, so nothing can be sold while it is still held.",
  },
  {
    group: "Visiting us",
    q: "Which branch should I visit?",
    a: "Kukatpally (opposite ISKCON Temple), Chanda Nagar (opposite HDFC Bank), Chinthal (Dee Nagar, Quthbullapur), Beeramguda (Ramchandra Reddy Nagar) or Punjagutta (6-3-709, 1st floor, Officers Colony). Pick the one nearest you — the process and the rate are the same at all five.",
  },
  {
    group: "Visiting us",
    q: "What are your opening hours?",
    a: "Timings differ by branch and are confirmed by phone. Call the branch before travelling so we can tell you whether the counter is open that day, rather than have you make the trip for nothing.",
  },
  {
    group: "Visiting us",
    q: "Do you buy gold on Sundays?",
    a: "Branch timings vary, including at weekends. Call the specific branch to confirm before you travel.",
  },
  {
    group: "Visiting us",
    q: "Can I sell gold on behalf of someone else?",
    a: "Yes, with their government photo ID and a short written authorisation. Lenders and gold buyers both require this, because the purchase has to record who the gold came from.",
  },
  {
    group: "Visiting us",
    q: "Can I sell gold or silver from home in Hyderabad?",
    a: "Yes, by requesting a doorstep visit. Call or WhatsApp us with what you have, the approximate weight, your area and pincode. We confirm whether your area is covered, the time and any visit charge before the visit. The items are weighed, tested and valued in front of you at home, and you can decline the offer.",
  },
  {
    group: "Visiting us",
    q: "Does AK Gold Company buy silver?",
    a: "Yes. AK Gold Company buys old silver jewellery, silver ornaments, eligible silver articles, silver coins, bars, utensils and pooja items at all five branches and by doorstep request. Each item is weighed and checked for purity in front of you.",
  },
  {
    group: "Gold, silver and AK Gold Company",
    q: "Where can I sell old gold in Hyderabad?",
    a: "You can sell old gold at any of AK Gold Company's five branches: Kukatpally (opposite ISKCON Temple), Chanda Nagar (opposite HDFC Bank), Chinthal (Dee Nagar, Quthbullapur), Beeramguda (Ramchandra Reddy Nagar) and Punjagutta (6-3-709, 1st floor, Officers Colony). You can also request a doorstep visit. Weighing, purity testing and the calculation are free, and you can decline the offer and take your gold home.",
  },
  {
    group: "Gold, silver and AK Gold Company",
    q: "Who buys old gold jewellery in Hyderabad?",
    a: "AK Gold Company buys old and used gold jewellery in Hyderabad at its five branches and by doorstep request. Old, inherited, mismatched and single-piece jewellery is valued on weight and tested purity at the rate in force that day. AK Gold Company is a gold and silver buying company, not a jewellery showroom or a lender.",
  },
  {
    group: "Gold, silver and AK Gold Company",
    q: "Where can I sell broken gold ornaments?",
    a: "Broken chains, bent bangles, single earrings and damaged ornaments can be sold at any of our five Hyderabad branches, or by doorstep request. Damage does not remove gold: each piece is weighed and tested for purity. Soldered joints or mixed-metal parts can lower the tested reading, and that reading is shown to you before the price is calculated.",
  },
  {
    group: "Gold, silver and AK Gold Company",
    q: "Can I sell used gold jewellery?",
    a: "Yes. Used gold jewellery, old ornaments and eligible gold coins are bought at all five branches. The piece does not need to be new, complete or part of a set — each item is valued on its own weight and tested purity.",
  },
  {
    group: "Gold, silver and AK Gold Company",
    q: "Which AK Gold Company branches buy gold?",
    a: "All five branches buy gold: Kukatpally, Chanda Nagar, Chinthal, Beeramguda and Punjagutta. The process and the per-gram rate are the same at each counter. Choose the branch nearest to you, or call or WhatsApp us and we will tell you which one suits your area.",
  },
  {
    group: "Gold, silver and AK Gold Company",
    q: "Where can I sell old silver in Hyderabad?",
    a: "You can sell old silver at all five AK Gold Company branches, or request a doorstep visit. Silver jewellery, ornaments, utensils and pooja items, coins and bars are weighed and checked for purity in front of you. Silver-plated items and German silver are not bought.",
  },
  {
    group: "Gold, silver and AK Gold Company",
    q: "What is AK Gold Company?",
    a: "AK Gold Company is a gold and silver buying company in Hyderabad, Telangana. It buys old, used and broken gold jewellery, eligible gold coins, old silver jewellery, silver ornaments and eligible silver articles from customers at five branches and by doorstep service. It is not a jewellery showroom, a manufacturer, a lender or a gold investment company.",
  },
  {
    group: "Gold, silver and AK Gold Company",
    q: "Does AK Gold Company offer doorstep service?",
    a: "Yes. You can request a doorstep valuation for gold or silver by phone or WhatsApp. Share what you have, your area and pincode. We confirm whether your area is covered, the time and any visit charge before the visit. Pledged gold is handled at our branches only.",
  },
  {
    group: "Gold, silver and AK Gold Company",
    q: "How do I contact AK Gold Company?",
    a: `Call or WhatsApp ${site.phoneDisplay}, email ${site.email}, or visit any of our five branches. Branches accept walk-ins; call before you travel so we can confirm the counter is open and the rate for the day.`,
  },
];

export const faqGroups = Array.from(new Set(faqs.map((f) => f.group)));

/** The answers used on the homepage FAQ block. */
export const homeFaqs = [
  faqs[0],
  faqs[4],
  faqs[5],
  faqs[7],
  faqs[12],
  faqs[13],
].map(({ q, a }) => ({ q, a }));
