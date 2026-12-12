"use client";

import { useState } from "react";
import { CheckCircle2, ChevronDown, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { trackEvent } from "@/lib/analytics";
import { site, waLink } from "@/lib/site";
import { silverCategories } from "@/lib/content/silver";

/**
 * Inline enquiry form for the silver page.
 *
 * It does not post to a server: the details are formatted into a WhatsApp
 * message, which is how the rest of the site takes enquiries. Submitting fires
 * the existing `generate_lead` event once. The button is a plain button, not a
 * `data-track="whatsapp"` link, so the same submit cannot also count as a
 * WhatsApp click.
 */

type Values = { name: string; mobile: string; item: string; note: string };

const EMPTY: Values = { name: "", mobile: "", item: "Silver jewellery", note: "" };

export function SilverEnquiry() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Partial<Values>>({});
  const [sent, setSent] = useState(false);

  const update = (field: keyof Values, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found: Partial<Values> = {};
    if (values.name.trim().length < 2) found.name = "Enter your name.";
    const digits = values.mobile.replace(/\D/g, "");
    const local = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
    if (!/^[6-9]\d{9}$/.test(local)) found.mobile = "Enter a valid 10-digit mobile number.";
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const message = [
      "Silver valuation enquiry — AK Gold Company",
      `Name: ${values.name.trim()}`,
      `Mobile: ${values.mobile.trim()}`,
      `What I have: ${values.item}`,
      values.note.trim() ? `Approx. weight / details: ${values.note.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    trackEvent("form", { method: "silver_enquiry", item: values.item });

    window.open(waLink(message), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <div className="glass glass-gold rounded-[1.5rem] p-6 sm:p-8">
      {sent ? (
        <div className="flex flex-col items-start gap-3">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/35 bg-gold/10 text-gold-bright">
            <CheckCircle2 className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
          </span>
          <p className="font-display text-[1.5rem] leading-tight text-bone">Thank you.</p>
          <p className="text-[0.92rem] leading-[1.8] text-ash">
            WhatsApp has opened with your details. Press send there and our team
            will reply with the silver rate for the day and the branch to visit.
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <a
              href={site.phoneHref}
              data-track="call"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-line px-5 text-[0.66rem] uppercase tracking-[0.16em] text-bone/85 transition-colors hover:border-gold/45 hover:text-gold-bright"
            >
              <Phone className="h-3.5 w-3.5 text-gold" strokeWidth={1.7} aria-hidden="true" />
              {site.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => {
                setValues(EMPTY);
                setSent(false);
              }}
              className="inline-flex min-h-[48px] items-center rounded-full border border-line px-5 text-[0.66rem] uppercase tracking-[0.16em] text-ash transition-colors hover:text-bone"
            >
              Send another
            </button>
          </div>
        </div>
      ) : (
        <>
          <p className="eyebrow">Enquiry</p>
          <p className="mt-3 font-display text-[1.5rem] leading-tight text-bone">
            Get a silver valuation
          </p>
          <p className="mt-2 text-[0.88rem] leading-[1.75] text-ash">
            Share a few details and we will continue on WhatsApp with the rate
            for today and the nearest branch.
          </p>

          <form onSubmit={onSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label htmlFor="silver-name" className="block text-[0.55rem] uppercase tracking-[0.26em] text-ash">
                Name
              </label>
              <input
                id="silver-name"
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={(event) => update("name", event.target.value)}
                placeholder="Your full name"
                className="mt-2 w-full rounded-xl border border-line bg-veil px-4 py-3 text-bone outline-none transition-colors placeholder:text-ash focus:border-gold/55"
              />
              {errors.name && <p className="mt-1 text-[0.72rem] text-danger">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="silver-mobile" className="block text-[0.55rem] uppercase tracking-[0.26em] text-ash">
                Mobile number
              </label>
              <input
                id="silver-mobile"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={values.mobile}
                onChange={(event) => update("mobile", event.target.value)}
                placeholder="10-digit mobile number"
                className="mt-2 w-full rounded-xl border border-line bg-veil px-4 py-3 text-bone tabular-nums outline-none transition-colors placeholder:text-ash focus:border-gold/55"
              />
              {errors.mobile && <p className="mt-1 text-[0.72rem] text-danger">{errors.mobile}</p>}
            </div>

            <div>
              <label htmlFor="silver-item" className="block text-[0.55rem] uppercase tracking-[0.26em] text-ash">
                What do you have?
              </label>
              <div className="relative mt-2">
                <select
                  id="silver-item"
                  value={values.item}
                  onChange={(event) => update("item", event.target.value)}
                  className="w-full appearance-none rounded-xl border border-line bg-veil px-4 py-3 pr-10 text-bone outline-none transition-colors focus:border-gold/55"
                >
                  {silverCategories.map((category) => (
                    <option key={category.title} value={category.title}>
                      {category.title}
                    </option>
                  ))}
                  <option value="A mix of silver items">A mix of silver items</option>
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ash"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </div>
            </div>

            <div>
              <label htmlFor="silver-note" className="block text-[0.55rem] uppercase tracking-[0.26em] text-ash">
                Approx. weight or details <span className="normal-case tracking-normal">(optional)</span>
              </label>
              <input
                id="silver-note"
                type="text"
                value={values.note}
                onChange={(event) => update("note", event.target.value)}
                placeholder="For example: 400 g of anklets and coins"
                className="mt-2 w-full rounded-xl border border-line bg-veil px-4 py-3 text-bone outline-none transition-colors placeholder:text-ash focus:border-gold/55"
              />
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-[linear-gradient(135deg,#f9edd2,#d8b264_45%,#a67c2c)] px-6 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-on-gold transition-all duration-500 hover:brightness-[1.06]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Send via WhatsApp
            </button>

            <p className="text-[0.78rem] leading-relaxed text-ash">
              We only use these details to answer your enquiry. No silver price
              is quoted on this page; the rate is confirmed by the branch.
            </p>
          </form>
        </>
      )}
    </div>
  );
}
