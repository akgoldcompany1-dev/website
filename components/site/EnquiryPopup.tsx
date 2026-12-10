"use client";

import { useEffect, useState } from "react";
import { Phone, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { site, waLink } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

type FormState = {
  name: string;
  mobile: string;
  location: string;
  pincode: string;
};

const EMPTY: FormState = { name: "", mobile: "", location: "", pincode: "" };

export function EnquiryPopup() {
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // Show once per browser session.
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem("ak-enquiry-popup-seen")) return;
    const timer = window.setTimeout(() => setOpen(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  const close = () => {
    setOpen(false);
    sessionStorage.setItem("ak-enquiry-popup-seen", "1");
  };

  const update = (field: keyof FormState, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validate = (): Partial<FormState> => {
    const next: Partial<FormState> = {};
    if (values.name.trim().length < 2) next.name = "Enter your name.";
    const digits = values.mobile.replace(/\D/g, "");
    const local = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
    if (!/^[6-9]\d{9}$/.test(local)) next.mobile = "Enter a valid 10-digit mobile number.";
    if (values.location.trim().length < 2) next.location = "Enter your location.";
    if (!/^\d{6}$/.test(values.pincode.trim())) next.pincode = "Enter a valid 6-digit pincode.";
    return next;
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const message = [
      "New enquiry — AK Gold Company",
      `Name: ${values.name.trim()}`,
      `Mobile: ${values.mobile.trim()}`,
      `Location: ${values.location.trim()}`,
      `Pincode: ${values.pincode.trim()}`,
    ].join("\n");

    trackEvent("form", { method: "whatsapp_enquiry", location: values.location.trim() });

    const href = waLink(message);
    window.open(href, "_blank", "noopener,noreferrer");
    setSubmitted(true);
    sessionStorage.setItem("ak-enquiry-popup-seen", "1");
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/70 px-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Enquiry form"
    >
      <div className="relative w-full max-w-md rounded-2xl border border-line-soft bg-ink p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-bone/70 transition-colors hover:text-bone"
        >
          <X className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
        </button>

        {submitted ? (
          <div className="flex flex-col items-start gap-3">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/35 bg-gold/10 text-gold-bright">
              <WhatsAppIcon className="h-5 w-5" />
            </span>
            <h2 className="font-display text-[1.5rem] leading-tight text-bone">
              Thank you!
            </h2>
            <p className="text-[0.9rem] leading-[1.8] text-ash">
              We have opened WhatsApp with your details. Press send there and our
              team will reply with the current gold rate and process.
            </p>
            <button
              type="button"
              onClick={close}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-[linear-gradient(135deg,#f9edd2,#d8b264_45%,#a67c2c)] px-5 py-2.5 text-[0.62rem] uppercase tracking-[0.2em] text-on-gold"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <h2 className="font-display text-[1.5rem] leading-tight text-bone">
              Get your gold valued
            </h2>
            <p className="mt-2 text-[0.85rem] leading-[1.7] text-ash">
              Share a few details and we will continue on WhatsApp.
            </p>

            <form onSubmit={onSubmit} noValidate className="mt-5 space-y-4">
              <div>
                <label htmlFor="popup-name" className="block text-[0.55rem] uppercase tracking-[0.28em] text-ash">
                  Name
                </label>
                <input
                  id="popup-name"
                  type="text"
                  value={values.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="Your full name"
                  className="mt-2 w-full rounded-xl border border-line bg-veil px-4 py-3 text-[0.9rem] text-bone outline-none transition-all placeholder:text-ash focus:border-gold/55"
                />
                {errors.name && <p className="mt-1 text-[0.72rem] text-danger">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="popup-mobile" className="block text-[0.55rem] uppercase tracking-[0.28em] text-ash">
                  Mobile number
                </label>
                <input
                  id="popup-mobile"
                  type="tel"
                  inputMode="tel"
                  value={values.mobile}
                  onChange={(e) => update("mobile", e.target.value)}
                  placeholder="10-digit mobile number"
                  className="mt-2 w-full rounded-xl border border-line bg-veil px-4 py-3 text-[0.9rem] text-bone tabular-nums outline-none transition-all placeholder:text-ash focus:border-gold/55"
                />
                {errors.mobile && <p className="mt-1 text-[0.72rem] text-danger">{errors.mobile}</p>}
              </div>

              <div>
                <label htmlFor="popup-location" className="block text-[0.55rem] uppercase tracking-[0.28em] text-ash">
                  Location
                </label>
                <input
                  id="popup-location"
                  type="text"
                  value={values.location}
                  onChange={(e) => update("location", e.target.value)}
                  placeholder="Your area / city"
                  className="mt-2 w-full rounded-xl border border-line bg-veil px-4 py-3 text-[0.9rem] text-bone outline-none transition-all placeholder:text-ash focus:border-gold/55"
                />
                {errors.location && <p className="mt-1 text-[0.72rem] text-danger">{errors.location}</p>}
              </div>

              <div>
                <label htmlFor="popup-pincode" className="block text-[0.55rem] uppercase tracking-[0.28em] text-ash">
                  Pincode
                </label>
                <input
                  id="popup-pincode"
                  type="text"
                  inputMode="numeric"
                  value={values.pincode}
                  onChange={(e) => update("pincode", e.target.value)}
                  placeholder="6-digit pincode"
                  className="mt-2 w-full rounded-xl border border-line bg-veil px-4 py-3 text-[0.9rem] text-bone tabular-nums outline-none transition-all placeholder:text-ash focus:border-gold/55"
                />
                {errors.pincode && <p className="mt-1 text-[0.72rem] text-danger">{errors.pincode}</p>}
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#f9edd2,#d8b264_45%,#a67c2c)] px-5 py-3 text-[0.62rem] uppercase tracking-[0.2em] text-on-gold"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Send via WhatsApp
                </button>
                <button
                  type="button"
                  onClick={close}
                  className="inline-flex items-center justify-center rounded-full border border-line px-5 py-3 text-[0.62rem] uppercase tracking-[0.2em] text-bone/70 transition-colors hover:text-bone"
                >
                  Skip
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}