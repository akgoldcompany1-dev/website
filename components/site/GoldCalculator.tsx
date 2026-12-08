"use client";

import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";
import { PURITY, goldValue, publishedRates, type Karat } from "@/lib/gold-rates";
import { site } from "@/lib/site";
import { BilingualHeading } from "@/components/site/BilingualHeading";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/**
 * Value calculator. The visitor enters the per-gram rate they were quoted
 * (or the rate published at the counter); we never invent a market rate here.
 */
export function GoldCalculator() {
  const [grams, setGrams] = useState("8");
  const [karat, setKarat] = useState<Karat>("22K");
  const [rate, setRate] = useState("");

  const numericGrams = Number.parseFloat(grams.replace(",", "."));
  const numericRate = Number.parseFloat(rate.replace(/,/g, ""));
  const safeRate = Number.isFinite(numericRate) && numericRate > 0 ? numericRate : null;

  const purity = PURITY.find((entry) => entry.karat === karat) ?? PURITY[1];
  const estimate = useMemo(
    () => goldValue(numericGrams, karat, safeRate),
    [numericGrams, karat, safeRate],
  );

  const pureGold =
    Number.isFinite(numericGrams) && numericGrams > 0
      ? (numericGrams * purity.fineness).toFixed(2)
      : null;

  return (
    <div className="glass glass-gold glass-edge overflow-hidden rounded-[1.5rem] p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/25 bg-gold/[0.07] text-gold-bright">
          <Calculator className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </span>
        <div>
          <BilingualHeading
            as="h2"
            className="font-display text-[1.25rem] leading-none text-bone"
          >
            Gold value calculator
          </BilingualHeading>
          <p className="mt-1.5 text-[0.6rem] uppercase tracking-[0.2em] text-ash">
            Weight × purity × rate
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <label className="block">
          <span className="block text-[0.55rem] uppercase tracking-[0.24em] text-ash">
            Weight (grams)
          </span>
          <input
            type="number"
            inputMode="decimal"
            min={0}
            step={0.1}
            value={grams}
            onChange={(event) => setGrams(event.target.value)}
            className="mt-2 w-full rounded-xl border border-line bg-veil px-4 py-3 text-[0.95rem] text-bone tabular-nums outline-none transition-colors focus:border-gold/55"
          />
        </label>

        <label className="block">
          <span className="block text-[0.55rem] uppercase tracking-[0.24em] text-ash">
            Purity
          </span>
          <select
            value={karat}
            onChange={(event) => setKarat(event.target.value as Karat)}
            className="mt-2 w-full rounded-xl border border-line bg-veil px-4 py-3 text-[0.95rem] text-bone outline-none transition-colors focus:border-gold/55"
          >
            {PURITY.map((entry) => (
              <option key={entry.karat} value={entry.karat} className="bg-charcoal text-bone">
                {entry.label} — {entry.note}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="block text-[0.55rem] uppercase tracking-[0.24em] text-ash">
            Rate per gram (₹)
          </span>
          <input
            type="number"
            inputMode="decimal"
            min={0}
            step={1}
            value={rate}
            onChange={(event) => setRate(event.target.value)}
            placeholder={
              publishedRates[karat] ? String(publishedRates[karat]) : "From the counter"
            }
            className="mt-2 w-full rounded-xl border border-line bg-veil px-4 py-3 text-[0.95rem] text-bone tabular-nums outline-none transition-colors placeholder:text-ash focus:border-gold/55"
          />
        </label>
      </div>

      <div className="mt-6 rounded-2xl border border-line-soft bg-veil-soft p-5">
        {estimate ? (
          <>
            <p className="text-[0.55rem] uppercase tracking-[0.24em] text-ash">
              Estimated gold value
            </p>
            <p className="mt-2 font-display text-[clamp(1.9rem,4vw,2.6rem)] leading-none text-gold-gradient tabular-nums">
              {inr.format(estimate)}
            </p>
            <dl className="mt-5 grid gap-2 text-[0.8rem] text-ash sm:grid-cols-3">
              <div>
                <dt className="text-[0.55rem] uppercase tracking-[0.2em] text-ash">
                  Gross weight
                </dt>
                <dd className="mt-1 tabular-nums text-bone/85">{numericGrams} g</dd>
              </div>
              <div>
                <dt className="text-[0.55rem] uppercase tracking-[0.2em] text-ash">
                  Pure gold equivalent
                </dt>
                <dd className="mt-1 tabular-nums text-bone/85">{pureGold} g</dd>
              </div>
              <div>
                <dt className="text-[0.55rem] uppercase tracking-[0.2em] text-ash">
                  Purity applied
                </dt>
                <dd className="mt-1 tabular-nums text-bone/85">
                  {(purity.fineness * 100).toFixed(1)}%
                </dd>
              </div>
            </dl>
          </>
        ) : (
          <p className="text-[0.88rem] leading-[1.8] text-ash">
            Enter the per-gram rate you have been quoted to see the calculation.
            We deliberately do not print a fixed rate here — gold rates change
            every working day, and a stale number is worse than none. Call{" "}
            <a
              href={site.phoneHref}
              data-track="call"
              className="text-gold-bright underline underline-offset-4"
            >
              {site.phoneDisplay}
            </a>{" "}
            for today&rsquo;s figure.
          </p>
        )}
      </div>

      <p className="mt-4 text-[0.7rem] leading-relaxed text-ash">
        This is an estimate of metal value before any deduction. The final price
        is confirmed at the counter after weighing and testing, and every
        deduction is stated before you agree. Stones and non-gold parts are
        excluded from the weight.
      </p>
    </div>
  );
}
