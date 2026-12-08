/**
 * Single source of truth for the hero carousel: image paths and the bilingual
 * quotes, so copy, timing and artwork can never drift apart.
 *
 * Timing is fixed and public because the component derives both the image and
 * the language from one clock:
 *   10s per slide — 5s English, then 5s Telugu — for a 30s loop.
 */

export type QuoteSegment = {
  text: string;
  /** Rendered with the metallic-gold brand gradient. */
  accent?: boolean;
};

export type HeroSlide = {
  id: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  en: QuoteSegment[];
  te: QuoteSegment[];
};

export const SLIDE_MS = 10_000;
export const LANGUAGE_MS = 5_000;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "trust",
    image: "/images/hero-customer-1.webp",
    width: 1400,
    height: 933,
    alt: "A customer handing gold jewellery and bars to an AK Gold Company appraiser at the counter",
    en: [
      { text: "Your Gold.", accent: true },
      { text: " Your Trust. The Right Value." },
    ],
    te: [
      { text: "మీ బంగారం అమ్మండి, " },
      { text: "వెంటనే క్యాష్ పొందండి", accent: true },
    ],
  },
  {
    id: "instant-cash",
    image: "/images/hero-customer-2.webp",
    width: 1400,
    height: 904,
    alt: "An AK Gold Company appraiser inspecting a gold necklace with a loupe for a customer",
    en: [
      { text: "Turn Your Gold Into " },
      { text: "Cash", accent: true },
      { text: ", Without the Wait." },
    ],
    te: [
      { text: "మీ బంగారానికి " },
      { text: "తక్షణ నగదు", accent: true },
      { text: "." },
    ],
  },
  {
    id: "every-gram",
    image: "/images/hero-customer-3.webp",
    width: 1400,
    height: 929,
    alt: "A customer watching her gold necklace being weighed on a scale at an AK Gold Company branch",
    en: [
      { text: "Every Gram Counts.", accent: true },
      { text: " Every Customer Matters." },
    ],
    te: [
      { text: "ప్రతి గ్రాము విలువైనదే.", accent: true },
      { text: " ప్రతి కస్టమర్ ముఖ్యమే." },
    ],
  },
];

export const LOOP_MS = SLIDE_MS * HERO_SLIDES.length;
