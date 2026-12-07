/**
 * Gold rate handling.
 *
 * We do not hard-code a market rate: any figure printed in source becomes
 * wrong the next morning and would be a false claim on a page customers use to
 * make a financial decision.
 *
 * OWNER ACTION: fill `publishedRates` with the per-gram buy-back rate in force
 * at the counter, and update `updatedOn` each working day. Until then the page
 * shows a clear "call for today's rate" state and the calculator asks the
 * visitor to enter the rate they were quoted.
 */

export const PURITY = [
  { karat: "24K", fineness: 0.999, label: "24K (999)", note: "Coins and bars" },
  { karat: "22K", fineness: 0.916, label: "22K (916)", note: "Standard jewellery" },
  { karat: "18K", fineness: 0.75, label: "18K (750)", note: "Stone-set jewellery" },
  { karat: "14K", fineness: 0.585, label: "14K (585)", note: "Lightweight / imported" },
] as const;

export type Karat = (typeof PURITY)[number]["karat"];

/** Per-gram buy-back rate in INR. Leave null until verified at the counter. */
export const publishedRates: Record<Karat, number | null> = {
  "24K": null,
  "22K": null,
  "18K": null,
  "14K": null,
};

/** ISO date of the last verified rate update, e.g. "2026-12-07". */
export const updatedOn: string | null = null;

export const hasPublishedRate = Object.values(publishedRates).some(
  (rate) => typeof rate === "number",
);

export const purityFactor = (karat: string) =>
  PURITY.find((entry) => entry.karat === karat)?.fineness ?? 0.916;

/** grams × purity × rate. Returns null when any input is missing. */
export function goldValue(
  grams: number,
  karat: string,
  ratePerGram: number | null,
) {
  if (!ratePerGram || !Number.isFinite(grams) || grams <= 0) return null;
  return Math.round(grams * purityFactor(karat) * ratePerGram);
}
