export type BranchContent = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  /** Two or three original paragraphs — one per branch, no template swap. */
  intro: string[];
  /** How to find the counter. */
  directions: string[];
  /** Honest reasons a customer from this area would choose this branch. */
  localNotes: { title: string; copy: string }[];
  faqs: { q: string; a: string }[];
  /** Telugu section, only where we can write it accurately. */
  telugu?: { heading: string; paragraphs: string[] };
  /** Editorial image used on the page (not presented as a branch photo). */
  image: { src: string; alt: string };
};

export const branchContent: BranchContent[] = [
  {
    slug: "kukatpally",
    metaTitle: "Gold & Silver Buyers in Kukatpally, Hyderabad | AK Gold",
    metaDescription:
      "Kukatpally branch, opposite ISKCON Temple, Allwyn Colony. Buy gold and silver with free valuation, market-based rates and same-day payment. Call before you travel.",
    h1: "Gold Buyers in Kukatpally, Hyderabad",
    intro: [
      "Our Kukatpally counter sits opposite the ISKCON Temple in Allwyn Colony, a short auto ride from KPHB Colony and walking distance from the Kukatpally main road bus stops. It is the branch most of our customers use, and the one where the counter is busiest on weekend afternoons.",
      "Everything happens at the counter: your gold is weighed, tested for purity and priced while you watch. There is no separate back room and no courier bag. If you do not like the figure, you take your jewellery home.",
      "People come here for a specific reason — a wedding to fund, a school fee due, a loan to close, or simply a locker full of bangles nobody wears. Whatever the reason, the conversation stays about weight, purity and rate.",
      "The counter also buys old silver jewellery, ornaments and utensils, weighed and checked in front of you in the same way.",
    ],
    directions: [
      "Landmark: directly opposite the ISKCON Temple, Allwyn Colony.",
      "Nearest main road: Kukatpally–Miyapur road, near the Allwyn Colony bus stop.",
      "Parking: street parking outside the shop; weekend afternoons are the busiest.",
      "From KPHB Colony: about a 10-minute auto ride; from Kukatpally metro station, a short auto or 15-minute walk.",
    ],
    localNotes: [
      {
        title: "Walk-in valuation, no appointment",
        copy: "Most visits here take under half an hour. If you are bringing a large collection, call first so we can set aside a staff member for you.",
      },
      {
        title: "Serves KPHB, Nizampet and Allwyn Colony",
        copy: "Customers from Nizampet and Bachupally often find this branch quicker to reach than the Punjagutta office, particularly outside peak traffic.",
      },
      {
        title: "Old gold and broken gold both accepted",
        copy: "This branch handles a lot of inherited jewellery and single earrings — items other shops turn away because they are not a full set.",
      },
    ],
    faqs: [
      {
        q: "Where exactly is the Kukatpally branch?",
        a: "Opposite the ISKCON Temple, Kamalaprasanna Nagar, Allwyn Colony, Kukatpally, Hyderabad 500072. Use the directions link on this page for turn-by-turn navigation.",
      },
      {
        q: "Is there parking near the Kukatpally counter?",
        a: "There is street parking directly outside. Weekend afternoons are the busiest time, so a weekday morning is usually quicker.",
      },
      {
        q: "Do I need an appointment?",
        a: "No. Walk in with your gold and a photo ID. For large collections, call ahead so we can arrange time at the counter.",
      },
      {
        q: "Can I sell gold here without a bill?",
        a: "Yes. Purity is tested at the counter; a bill is helpful but not required. A government photo ID is required for the purchase record.",
      },
    ],
    telugu: {
      heading: "బంగారం అమ్మాలంటే — కూకట్‌పల్లి బ్రాంచ్",
      paragraphs: [
        "మీ పాత బంగారం, పగిలిన నగలు, నాణేలు ఇక్కడ నేరుగా తూకం వేసి, శుద్ధత పరీక్షించి, ఆ రోజు ధర ప్రకారం విలువ కట్టి కొంటాము. బిల్లు లేకపోయినా పర్వాలేదు — ప్రభుత్వ ఫోటో ఐడీ తప్పనిసరి.",
        "ఇస్కాన్ దేవాలయం ఎదురుగా, ఆల్విన్ కాలనీలో మా బ్రాంచ్ ఉంది. తూకం, శుద్ధత, ధర — అన్నీ మీ ముందే చూపిస్తాము. మీకు ధర ఒప్పుకోకపోతే బంగారం తీసుకుని వెళ్లవచ్చు.",
        "ఏమి తీసుకురావాలి? బంగారం, ప్రభుత్వ ఫోటో ఐడీ. బిల్లు లేదా హాల్‌మార్క్ సర్టిఫికెట్ ఉంటే తీసుకురండి — అది ధరను పెంచదు, కానీ పరీక్ష త్వరగా పూర్తవుతుంది.",
      ],
    },
    image: {
      src: "/images/gold-chain.jpg",
      alt: "Gold chain being examined at the counter before valuation",
    },
  },
  {
    slug: "chanda-nagar",
    metaTitle: "Gold & Silver Buyers in Chanda Nagar & Miyapur | AK Gold",
    metaDescription:
      "Gold and silver buying at Door No. 130/1, opposite HDFC Bank, Chandanagar — serving Miyapur, Lingampally and Gangaram. Free purity test, same-day payment.",
    h1: "Gold Buyers in Chanda Nagar & Miyapur",
    intro: [
      "The Chanda Nagar branch is on the Miyapur side of the city, at Door No. 130/1 opposite HDFC Bank in Gangaram. If you live between Miyapur and Lingampally, this is usually faster than travelling into the centre of Hyderabad.",
      "That stretch of road has a lot of family jewellery passing through it — wedding sets from the 1990s, bangles bought at the old Miyapur market, gold kept for daughters' marriages. We value it on gold content, not on whether the design is still in fashion.",
      "The counter is on the ground floor, so there are no stairs to negotiate with a bag of jewellery. Weighing, testing and the written calculation all happen in front of you.",
      "Old silver jewellery, ornaments and utensils are bought at this counter too, with the weight and purity checked in front of you.",
    ],
    directions: [
      "Landmark: opposite HDFC Bank, Gangaram, on the Chanda Nagar main road.",
      "From Miyapur: about a 10-minute drive along the Miyapur–Chanda Nagar road.",
      "From Lingampally: direct route via Gangaram; auto drivers recognise the HDFC Bank landmark.",
      "The entrance is at street level, with parking outside.",
    ],
    localNotes: [
      {
        title: "Closest branch for Miyapur and Lingampally",
        copy: "If you are coming from Miyapur, Madinaguda or Lingampally, this counter saves you the trip into Punjagutta or Kukatpally.",
      },
      {
        title: "Good for large family collections",
        copy: "Wedding sets with multiple items are sorted and valued item by item, so you can sell part of a set and keep the rest.",
      },
      {
        title: "Same-day payment",
        copy: "Cash within legal limits, or bank transfer and UPI in your name. Bank transfers usually reflect within the same working day.",
      },
    ],
    faqs: [
      {
        q: "Which areas does the Chanda Nagar branch serve?",
        a: "Chanda Nagar, Miyapur, Gangaram, Lingampally, Madinaguda and Bachupally. Customers from all of these areas regularly use this counter.",
      },
      {
        q: "Where is the branch exactly?",
        a: "Door No. 130/1, opposite HDFC Bank, Gangaram, Chanda Nagar, Hyderabad 500050.",
      },
      {
        q: "Can I sell a wedding set here?",
        a: "Yes. Each item is weighed and tested separately, so you can sell the whole set or only the pieces you no longer need.",
      },
      {
        q: "Do you buy gold coins?",
        a: "Yes, with or without a certificate, after testing. Coins are usually the quickest item to value.",
      },
    ],
    telugu: {
      heading: "చందానగర్ / మియాపూర్ బ్రాంచ్ — బంగారం కొనుగోలు",
      paragraphs: [
        "మియాపూర్, లింగంపల్లి, గంగారం నుండి వచ్చే వారికి ఇది దగ్గరి బ్రాంచ్. హెచ్‌డీఎఫ్‌సీ బ్యాంక్ ఎదురుగా, డోర్ నం. 130/1లో ఉంది.",
        "పాత బంగారం, పగిలిన నగలు, పెళ్లి సెట్లు, నాణేలు — అన్నీ తూకం వేసి, శుద్ధత చూసి, ఆ రోజు ధర ప్రకారం విలువ కడతాము. బిల్లు అవసరం లేదు; ప్రభుత్వ ఫోటో ఐడీ తప్పనిసరి.",
        "ఒకే సెట్‌లో కొన్ని నగలు మాత్రమే అమ్మాలన్నా వీలుంది — ప్రతి వస్తువుకు విడిగా విలువ కడతాము.",
      ],
    },
    image: {
      src: "/images/molten-gold.jpg",
      alt: "Molten gold being prepared for refining after purchase",
    },
  },
  {
    slug: "chinthal",
    metaTitle: "Gold & Silver Buyers in Chinthal & Quthbullapur | AK Gold",
    metaDescription:
      "Sell gold or silver at our Chinthal branch, Dee Nagar, Quthbullapur. Old gold, broken jewellery, coins and old silver bought at market-linked rates with no hidden cuts.",
    h1: "Gold Buyers in Chinthal & Quthbullapur",
    intro: [
      "The Chinthal branch is a neighbourhood counter in Dee Nagar, Quthbullapur — the kind of place where you can walk in without booking a slot and talk to the same staff member from start to finish.",
      "It serves Chinthal, Quthbullapur, Suraram and the residential colonies along the Nizampet–Bachupally corridor. Most customers arrive with a small number of items: a chain, a couple of bangles, an old ring. Small transactions are welcome here and are treated exactly the same as large ones.",
      "If you have only two or three grams to sell, this is a sensible branch to use. There is no minimum quantity and no suggestion that a small sale is not worth the counter's time.",
      "The Chinthal counter also buys old silver jewellery, ornaments and utensils; each piece is weighed and checked in front of you.",
    ],
    directions: [
      "Landmark: Dee Nagar, Chinthal, in the Quthbullapur area.",
      "From Nizampet or Bachupally: a short drive along the Chinthal road.",
      "From Quthbullapur main road: turn into Dee Nagar and ask for the gold buying counter.",
      "Street parking is available directly outside.",
    ],
    localNotes: [
      {
        title: "Small quantities accepted",
        copy: "Two grams or two hundred, the process is the same. There is no minimum weight for a valuation.",
      },
      {
        title: "Quiet counter, no rush",
        copy: "This branch is less busy than Kukatpally, so the valuation is unhurried and you can ask as many questions as you need.",
      },
      {
        title: "Serves Quthbullapur and Suraram",
        copy: "Customers from Suraram and the Quthbullapur industrial area use this branch to avoid crossing into Kukatpally.",
      },
    ],
    faqs: [
      {
        q: "Where is the Chinthal branch?",
        a: "Dee Nagar, Chinthal, Quthbullapur, Hyderabad 500054. Call before travelling and we will guide you to the counter.",
      },
      {
        q: "Is there a minimum quantity to sell?",
        a: "No. A single ring or a small chain can be valued and bought. The process does not change with size.",
      },
      {
        q: "Do you buy gold without a bill here?",
        a: "Yes, after purity testing. Bring a government photo ID for the purchase record.",
      },
      {
        q: "Which areas are closest?",
        a: "Chinthal, Quthbullapur, Suraram, Nizampet, Bachupally and Pragathi Nagar.",
      },
    ],
    image: {
      src: "/images/gold-bars.jpg",
      alt: "Gold bars used to illustrate gold purity and valuation",
    },
  },
  {
    slug: "beeramguda",
    metaTitle: "Gold & Silver Buyers in Beeramguda & Patancheru | AK Gold",
    metaDescription:
      "Gold and silver buying in Beeramguda, Ramchandra Reddy Nagar. Weights, purity and price shown to you before you agree. Payment by cash or bank transfer.",
    h1: "Gold Buyers in Beeramguda & Patancheru",
    intro: [
      "Beeramguda is our westernmost branch, in Ramchandra Reddy Nagar, serving the Patancheru corridor, Ameenpur and the BHEL township. For many customers here the alternative is a 45-minute trip to Kukatpally, which is exactly why this counter exists.",
      "The area has a mix of long-standing local families and newer residents working in the industrial belt. Both tend to bring straightforward items — old bangles, a chain, coins kept aside — and both get the same explanation of the arithmetic before any price is agreed.",
      "We are not a pawnbroker and do not offer loans. This is a buying counter: you bring gold or silver, we value it, you decide.",
      "Along with gold, this counter buys old silver jewellery, ornaments and utensils, valued on weight and tested purity in front of you.",
    ],
    directions: [
      "Landmark: Ramchandra Reddy Nagar, Beeramguda.",
      "From Patancheru: a short drive towards Beeramguda on the main road.",
      "From Ameenpur or BHEL: direct route via Ramachandrapuram.",
      "Call ahead for the last stretch — the lane is narrow and easy to overshoot.",
    ],
    localNotes: [
      {
        title: "Avoids the trip to central Hyderabad",
        copy: "For Patancheru, Ameenpur and BHEL residents this is the nearest of our five branches.",
      },
      {
        title: "Coins and small bars",
        copy: "A lot of gold in this area is held as coins rather than jewellery. Coins are valued quickly after testing.",
      },
      {
        title: "No loan products",
        copy: "We only buy gold. We do not lend against it, which means there is no pressure toward a product you did not ask for.",
      },
    ],
    faqs: [
      {
        q: "Where is the Beeramguda branch?",
        a: "Ramchandra Reddy Nagar, Beeramguda, Hyderabad 502032. Call before you travel and we will share the exact location pin.",
      },
      {
        q: "Do you offer gold loans?",
        a: "No. We are a gold buyer, not a lender. We can help settle an existing pledge when buying the gold, but we do not advance money against jewellery.",
      },
      {
        q: "Can I sell coins without a certificate?",
        a: "Yes. Purity is tested. A certificate speeds things up but is not required.",
      },
      {
        q: "Which areas do you serve from here?",
        a: "Beeramguda, Patancheru, Ameenpur, BHEL, Ramachandrapuram and the western edge of Miyapur.",
      },
    ],
    image: {
      src: "/images/gold-bars.jpg",
      alt: "Gold coins and bars being sorted for valuation",
    },
  },
  {
    slug: "punjagutta",
    metaTitle: "Gold & Silver Buyers in Punjagutta & Ameerpet | AK Gold",
    metaDescription:
      "Visit our Punjagutta branch at 6-3-709, 1st floor, Officers Colony. Free valuation of old gold, silver, coins and pledged jewellery. Call for timings.",
    h1: "Gold Buyers in Punjagutta & Ameerpet",
    intro: [
      "The Punjagutta office is on the first floor at 6-3-709, Officers Colony — a quieter setting than a street-front shop, which suits customers who would rather not discuss a sale in front of a crowd.",
      "It is the most central of our five locations, within reach of Ameerpet, Somajiguda, Banjara Hills, Khairatabad and Begumpet. Customers here often have a mix of old jewellery and pledged items, and want a longer conversation before deciding.",
      "Being on the first floor means stairs, so if that is difficult for you, the Kukatpally or Chanda Nagar counters are at street level and may be easier.",
      "The office also buys old silver jewellery, ornaments and utensils, and handles pledged gold once the loan is settled with the lender.",
    ],
    directions: [
      "Landmark: 6-3-709, 1st floor, Punjagutta Officers Colony.",
      "Nearest metro: Punjagutta metro station, a short walk away.",
      "From Ameerpet: about five minutes by auto towards Punjagutta.",
      "Look for the building entrance and take the stairs to the first floor; call if you cannot find it.",
    ],
    localNotes: [
      {
        title: "A quieter, seated valuation",
        copy: "The first-floor office is calmer than a main-road shop, which many customers prefer when discussing family jewellery.",
      },
      {
        title: "Pledged gold conversations",
        copy: "This branch handles most of our pledged-gold enquiries, because customers here often want the loan and the sale worked out together.",
      },
      {
        title: "Central for Ameerpet and Banjara Hills",
        copy: "Within a short drive of Ameerpet, Somajiguda, Khairatabad and Begumpet.",
      },
    ],
    faqs: [
      {
        q: "Where is the Punjagutta branch?",
        a: "6-3-709, 1st floor, Punjagutta Officers Colony, Hyderabad 500016. It is an office rather than a street shop, so call if the entrance is unclear.",
      },
      {
        q: "Is there a lift?",
        a: "The office is on the first floor and is reached by stairs. If stairs are difficult, use the Kukatpally or Chanda Nagar branch, which are at street level.",
      },
      {
        q: "Can I discuss pledged gold here?",
        a: "Yes. Bring the pledge documents and the latest statement showing the outstanding amount, and we will work through the numbers with you.",
      },
      {
        q: "Do you buy gold from Banjara Hills customers?",
        a: "Yes — customers from Banjara Hills, Somajiguda and Ameerpet regularly use this branch.",
      },
    ],
    image: {
      src: "/images/gold-chain.jpg",
      alt: "Gold jewellery laid out for a valuation at the Punjagutta office",
    },
  },
];

export const getBranchContent = (slug: string) =>
  branchContent.find((branch) => branch.slug === slug);
