import Link from "next/link";
import { Phone } from "lucide-react";
import { PURITY, hasPublishedRate, publishedRates, updatedOn } from "@/lib/gold-rates";
import { site } from "@/lib/site";
import { BilingualHeading } from "@/components/site/BilingualHeading";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/**
 * Today's rate panel. Shows the verified counter rate when `publishedRates` has
 * been filled in; otherwise it shows an honest "call for today's rate" state
 * rather than a made-up number.
 */
export function RatePanel() {
  return (
    <div className="glass glass-gold glass-edge overflow-hidden rounded-[1.5rem] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[0.55rem] uppercase tracking-[0.26em] text-gold-bright">
            Counter rate
          </p>
          <BilingualHeading
            as="h2"
            className="mt-2 font-display text-[1.4rem] leading-none text-bone"
          >
            Gold rate in Hyderabad today
          </BilingualHeading>
        </div>
        <span className="rounded-full border border-line px-3 py-1.5 text-[0.53rem] uppercase tracking-[0.2em] text-ash">
          {hasPublishedRate && updatedOn
            ? `Updated ${updatedOn}`
            : "Confirmed by phone"}
        </span>
      </div>

      {hasPublishedRate ? (
        <table className="mt-6 w-full border-collapse text-left">
          <caption className="sr-only">
            Per-gram buy-back rate by purity at AK Gold Company
          </caption>
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="py-2 text-[0.55rem] uppercase tracking-[0.2em] text-ash">
                Purity
              </th>
              <th scope="col" className="py-2 text-right text-[0.55rem] uppercase tracking-[0.2em] text-ash">
                Per gram
              </th>
              <th scope="col" className="py-2 text-right text-[0.55rem] uppercase tracking-[0.2em] text-ash">
                Per 10 g
              </th>
            </tr>
          </thead>
          <tbody>
            {PURITY.filter((entry) => publishedRates[entry.karat]).map((entry) => {
              const rate = publishedRates[entry.karat] as number;
              return (
                <tr key={entry.karat} className="border-b border-line-soft">
                  <th scope="row" className="py-3 text-[0.85rem] font-normal text-bone/85">
                    {entry.label}
                    <span className="mt-0.5 block text-[0.62rem] text-ash">
                      {entry.note}
                    </span>
                  </th>
                  <td className="py-3 text-right text-[0.85rem] text-bone tabular-nums">
                    {inr.format(rate)}
                  </td>
                  <td className="py-3 text-right text-[0.85rem] text-ash tabular-nums">
                    {inr.format(rate * 10)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      ) : (
        <div className="mt-6 rounded-2xl border border-line-soft bg-veil-soft p-5">
          <p className="text-[0.9rem] leading-[1.8] text-ash">
            Gold rates move every working day, so we confirm the rate in force
            at the counter instead of publishing a figure that goes out of date.
            Call or WhatsApp the branch and you will be told the exact per-gram
            rate for 22K, 24K and 18K before you travel.
          </p>
          <a
            href={site.phoneHref}
            data-track="call"
            className="mt-5 inline-flex items-center gap-2.5 rounded-full bg-[linear-gradient(135deg,#f9edd2,#e0bd76_38%,#c79b45_68%,#8f6a24)] px-5 py-3 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-on-gold"
          >
            <Phone className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
            Call {site.phoneDisplay}
          </a>
        </div>
      )}

      <p className="mt-5 text-[0.72rem] leading-relaxed text-ash">
        These are buy-back rates for gold content, not jewellery retail prices.
        Retail prices include making charges, wastage and GST, which do not form
        part of what a buyer can pay for the metal.{" "}
        <Link href="/sell-gold-hyderabad" className="text-gold-bright underline underline-offset-4">
          How the price is calculated
        </Link>
      </p>
    </div>
  );
}
