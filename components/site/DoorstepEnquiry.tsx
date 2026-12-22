"use client";

import { useState } from "react";
import { CheckCircle2, ChevronDown, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { trackEvent } from "@/lib/analytics";
import { site, waLink } from "@/lib/site";

/**
 * Doorstep request form. Like the other forms on the site it does not post to
 * a server: it prepares a WhatsApp message and opens WhatsApp. Submitting fires
 * the `generate_lead` event once with the metal and method, so doorstep
 * requests can be separated from branch enquiries in analytics.
 */

type Values = {
  name: string;
  mobile: string;
  area: string;
  pincode: string;
  item: string;
  when: string;
};

export function DoorstepEnquiry({
  metal,
  heading,
  intro,
  itemOptions,
}: {
  metal: "gold" | "silver";
  heading: string;
  intro: string;
  itemOptions: string[];
}) {
  const empty: Values = {
    name: "",
    mobile: "",
    area: "",
    pincode: "",
    item: itemOptions[0],
    when: "",
  };
  const [values, setValues] = useState<Values>(empty);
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
    if (values.area.trim().length < 2) found.area = "Enter your area.";
    if (!/^\d{6}$/.test(values.pincode.trim())) found.pincode = "Enter a valid 6-digit pincode.";
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const message = [
      `Doorstep ${metal} valuation request — AK Gold Company`,
      `Name: ${values.name.trim()}`,
      `Mobile: ${values.mobile.trim()}`,
      `Area: ${values.area.trim()}`,
      `Pincode: ${values.pincode.trim()}`,
      `What I have: ${values.item}`,
      values.when.trim() ? `Preferred day / time: ${values.when.trim()}` : "",
      "Please confirm whether my area is covered, the time and any visit charge.",
    ]
      .filter(Boolean)
      .join("\n");

    trackEvent("form", { method: "doorstep_enquiry", metal });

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
            WhatsApp has opened with your request. Press send there and our team
            will confirm whether your area is covered, the time and any visit
            charge before anything is arranged.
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
                setValues(empty);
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
          <p className="eyebrow">Doorstep request</p>
          <p className="mt-3 font-display text-[1.5rem] leading-tight text-bone">{heading}</p>
          <p className="mt-2 text-[0.88rem] leading-[1.75] text-ash">{intro}</p>

          <form onSubmit={onSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label htmlFor="doorstep-name" className="block text-[0.55rem] uppercase tracking-[0.26em] text-ash">
                Name
              </label>
              <input
                id="doorstep-name"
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
              <label htmlFor="doorstep-mobile" className="block text-[0.55rem] uppercase tracking-[0.26em] text-ash">
                Mobile number
              </label>
              <input
                id="doorstep-mobile"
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

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="doorstep-area" className="block text-[0.55rem] uppercase tracking-[0.26em] text-ash">
                  Area
                </label>
                <input
                  id="doorstep-area"
                  type="text"
                  value={values.area}
                  onChange={(event) => update("area", event.target.value)}
                  placeholder="For example: Nizampet"
                  className="mt-2 w-full rounded-xl border border-line bg-veil px-4 py-3 text-bone outline-none transition-colors placeholder:text-ash focus:border-gold/55"
                />
                {errors.area && <p className="mt-1 text-[0.72rem] text-danger">{errors.area}</p>}
              </div>
              <div>
                <label htmlFor="doorstep-pincode" className="block text-[0.55rem] uppercase tracking-[0.26em] text-ash">
                  Pincode
                </label>
                <input
                  id="doorstep-pincode"
                  type="text"
                  inputMode="numeric"
                  value={values.pincode}
                  onChange={(event) => update("pincode", event.target.value)}
                  placeholder="6-digit pincode"
                  className="mt-2 w-full rounded-xl border border-line bg-veil px-4 py-3 text-bone tabular-nums outline-none transition-colors placeholder:text-ash focus:border-gold/55"
                />
                {errors.pincode && <p className="mt-1 text-[0.72rem] text-danger">{errors.pincode}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="doorstep-item" className="block text-[0.55rem] uppercase tracking-[0.26em] text-ash">
                What do you have?
              </label>
              <div className="relative mt-2">
                <select
                  id="doorstep-item"
                  value={values.item}
                  onChange={(event) => update("item", event.target.value)}
                  className="w-full appearance-none rounded-xl border border-line bg-veil px-4 py-3 pr-10 text-bone outline-none transition-colors focus:border-gold/55"
                >
                  {itemOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ash"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </div>
            </div>

            <div>
              <label htmlFor="doorstep-when" className="block text-[0.55rem] uppercase tracking-[0.26em] text-ash">
                Preferred day or time <span className="normal-case tracking-normal">(optional)</span>
              </label>
              <input
                id="doorstep-when"
                type="text"
                value={values.when}
                onChange={(event) => update("when", event.target.value)}
                placeholder="For example: weekday morning"
                className="mt-2 w-full rounded-xl border border-line bg-veil px-4 py-3 text-bone outline-none transition-colors placeholder:text-ash focus:border-gold/55"
              />
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-[linear-gradient(135deg,#f9edd2,#d8b264_45%,#a67c2c)] px-6 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-on-gold transition-all duration-500 hover:brightness-[1.06]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Send request via WhatsApp
            </button>

            <p className="text-[0.78rem] leading-relaxed text-ash">
              We only use these details to answer your request. Coverage, time
              and any visit charge are confirmed by the branch before a visit.
            </p>
          </form>
        </>
      )}
    </div>
  );
}
