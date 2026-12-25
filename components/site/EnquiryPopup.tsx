"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { Hash, MapPin, Phone, UserRound, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { waLink } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

type FormState = {
  name: string;
  mobile: string;
  location: string;
  pincode: string;
};

const EMPTY: FormState = { name: "", mobile: "", location: "", pincode: "" };

const SEEN_KEY = "ak-enquiry-popup-seen";
const OPEN_DELAY_MS = 10000;

const fieldClass =
  "h-[54px] w-full rounded-2xl border border-[#d8c189] bg-white/75 pl-12 pr-4 text-[#241c10] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] outline-none transition-all duration-300 placeholder:text-[#9a8a70] focus:border-[#b58a38] focus:bg-white focus:shadow-[0_0_0_4px_rgba(201,162,77,0.18)]";

const iconClass =
  "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#b58a38]";

export function EnquiryPopup() {
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // Show once per browser session, 10 seconds after the page loads.
    if (typeof window === "undefined") return;
    try {
      if (sessionStorage.getItem(SEEN_KEY)) return;
    } catch {
      // Private mode can block storage; still show the popup.
    }
    const timer = window.setTimeout(() => setOpen(true), OPEN_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // Private mode can block storage; closing still works.
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, close]);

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
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // Ignore storage errors.
    }
  };

  if (!open) return null;

  return (
    <div
      className="enquiry-overlay fixed inset-0 z-[90] flex items-end justify-center bg-[#1b140c]/60 px-3 py-3 backdrop-blur-[4px] sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="enquiry-card relative w-full max-w-[660px] rounded-[28px] bg-[linear-gradient(135deg,#f7e8c4_0%,#d2ac5a_22%,#a8823a_42%,#f1dca4_62%,#c9a24d_82%,#8f6d2e_100%)] p-[1.5px] shadow-[0_34px_90px_-24px_rgba(40,26,8,0.65),0_0_0_1px_rgba(255,244,214,0.25)]">
        <div className="relative overflow-hidden rounded-[26.5px] bg-[#fbf6ea]">
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-3.5 top-3.5 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e2c98f] bg-[#fbf6ea]/95 text-[#3a2f1e] shadow-[0_6px_18px_-6px_rgba(40,26,8,0.45)] backdrop-blur transition-all duration-300 hover:scale-105 hover:bg-white sm:right-4 sm:top-4"
          >
            <X className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden="true" />
          </button>

          <div className="max-h-[calc(100dvh-1.5rem)] overflow-y-auto overscroll-contain sm:max-h-[calc(100dvh-3rem)]">
            {/* Showroom photograph */}
            <div className="relative h-[190px] w-full shrink-0 overflow-hidden bg-[#e9d9b6] sm:h-[296px]">
              <Image
                src="/images/popup/gold-valuation.webp"
                alt="A woman in an elegant saree and gold jewellery with a gold valuation expert at a premium jewellery showroom counter"
                fill
                sizes="(max-width: 680px) 100vw, 660px"
                className="object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(28,20,8,0.22)_0%,transparent_28%,transparent_70%,rgba(28,20,8,0.18)_100%)]" />
              <svg
                viewBox="0 0 660 40"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute inset-x-0 bottom-[-1px] h-[24px] w-full sm:h-[32px]"
              >
                <defs>
                  <linearGradient id="enquiry-gold-curve" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#c9a24d" />
                    <stop offset="50%" stopColor="#f1dca4" />
                    <stop offset="100%" stopColor="#b58a38" />
                  </linearGradient>
                </defs>
                <path d="M0 40 C 180 0, 480 0, 660 40 Z" fill="#fbf6ea" />
                <path
                  d="M0 40 C 180 0, 480 0, 660 40"
                  fill="none"
                  stroke="url(#enquiry-gold-curve)"
                  strokeWidth="2.5"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>

            {/* Form section */}
            <div className="relative px-5 pb-5 pt-3 sm:px-9 sm:pb-6 sm:pt-3">
              {submitted ? (
                <div className="flex flex-col items-center gap-3 py-6 text-center">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#e2c98f] bg-[linear-gradient(135deg,#f9edd2,#e6cc8f)] text-[#8a6524]">
                    <WhatsAppIcon className="h-6 w-6" />
                  </span>
                  <h2
                    id="enquiry-title"
                    className="font-display text-[#241c10]"
                  >
                    Thank you!
                  </h2>
                  <p className="max-w-sm text-[#6b5d47]">
                    We have opened WhatsApp with your details. Press send there and our
                    team will reply with the current gold rate and process.
                  </p>
                  <button
                    type="button"
                    onClick={close}
                    className="mt-3 inline-flex h-12 w-full max-w-[240px] items-center justify-center rounded-2xl bg-[linear-gradient(120deg,#f7e5b6_0%,#e3c170_22%,#c9a24d_48%,#b58a38_72%,#e9cf92_100%)] text-[15px] font-semibold uppercase text-[#1c1508] shadow-[0_12px_26px_-12px_rgba(160,120,40,0.85)]"
                    style={{ letterSpacing: "0.14em" }}
                  >
                    Close
                  </button>
                </div>
              ) : (
                <>
                  <div className="text-center">
                    <h2
                      id="enquiry-title"
                      className="font-display text-[#241c10]"
                    >
                      Get Your Gold Valued
                    </h2>
                    <p className="mx-auto mt-2 max-w-md text-[#6b5d47]">
                      Share a few details and receive a transparent gold valuation
                      through WhatsApp.
                    </p>
                  </div>

                  <form onSubmit={onSubmit} noValidate className="mt-4 space-y-3">
                    <div>
                      <label htmlFor="popup-name" className="sr-only">
                        Full Name
                      </label>
                      <div className="relative">
                        <span className={iconClass}>
                          <UserRound className="h-[19px] w-[19px]" strokeWidth={1.7} aria-hidden="true" />
                        </span>
                        <input
                          id="popup-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={values.name}
                          onChange={(e) => update("name", e.target.value)}
                          placeholder="Full Name"
                          aria-invalid={errors.name ? true : undefined}
                          aria-describedby={errors.name ? "popup-name-error" : undefined}
                          className={fieldClass}
                        />
                      </div>
                      {errors.name && (
                        <p id="popup-name-error" className="mt-1.5 pl-1 text-[0.78rem] text-[#a8502c]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="popup-mobile" className="sr-only">
                        Mobile Number
                      </label>
                      <div className="relative">
                        <span className={iconClass}>
                          <Phone className="h-[19px] w-[19px]" strokeWidth={1.7} aria-hidden="true" />
                        </span>
                        <input
                          id="popup-mobile"
                          name="mobile"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          value={values.mobile}
                          onChange={(e) => update("mobile", e.target.value)}
                          placeholder="Mobile Number"
                          aria-invalid={errors.mobile ? true : undefined}
                          aria-describedby={errors.mobile ? "popup-mobile-error" : undefined}
                          className={`${fieldClass} tabular-nums`}
                        />
                      </div>
                      {errors.mobile && (
                        <p id="popup-mobile-error" className="mt-1.5 pl-1 text-[0.78rem] text-[#a8502c]">
                          {errors.mobile}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="popup-location" className="sr-only">
                        Location / Area
                      </label>
                      <div className="relative">
                        <span className={iconClass}>
                          <MapPin className="h-[19px] w-[19px]" strokeWidth={1.7} aria-hidden="true" />
                        </span>
                        <input
                          id="popup-location"
                          name="location"
                          type="text"
                          autoComplete="address-level2"
                          value={values.location}
                          onChange={(e) => update("location", e.target.value)}
                          placeholder="Location / Area"
                          aria-invalid={errors.location ? true : undefined}
                          aria-describedby={errors.location ? "popup-location-error" : undefined}
                          className={fieldClass}
                        />
                      </div>
                      {errors.location && (
                        <p id="popup-location-error" className="mt-1.5 pl-1 text-[0.78rem] text-[#a8502c]">
                          {errors.location}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="popup-pincode" className="sr-only">
                        Pincode
                      </label>
                      <div className="relative">
                        <span className={iconClass}>
                          <Hash className="h-[19px] w-[19px]" strokeWidth={1.7} aria-hidden="true" />
                        </span>
                        <input
                          id="popup-pincode"
                          name="pincode"
                          type="text"
                          inputMode="numeric"
                          autoComplete="postal-code"
                          maxLength={6}
                          value={values.pincode}
                          onChange={(e) => update("pincode", e.target.value)}
                          placeholder="Pincode"
                          aria-invalid={errors.pincode ? true : undefined}
                          aria-describedby={errors.pincode ? "popup-pincode-error" : undefined}
                          className={`${fieldClass} tabular-nums`}
                        />
                      </div>
                      {errors.pincode && (
                        <p id="popup-pincode-error" className="mt-1.5 pl-1 text-[0.78rem] text-[#a8502c]">
                          {errors.pincode}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="mt-1 inline-flex h-[54px] w-full items-center justify-center gap-2.5 rounded-2xl bg-[linear-gradient(120deg,#f7e5b6_0%,#e3c170_22%,#c9a24d_48%,#b58a38_72%,#e9cf92_100%)] text-[15px] font-semibold uppercase text-[#1c1508] shadow-[0_16px_34px_-14px_rgba(150,112,36,0.9),inset_0_1px_0_rgba(255,255,255,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-14px_rgba(150,112,36,0.95),inset_0_1px_0_rgba(255,255,255,0.7)] active:translate-y-0"
                      style={{ letterSpacing: "0.13em" }}
                    >
                      <WhatsAppIcon className="h-[19px] w-[19px]" />
                      Continue via WhatsApp
                    </button>

                    <button
                      type="button"
                      onClick={close}
                      className="block w-full py-1 text-center text-[14px] font-medium text-[#6b5d47] underline decoration-[#c9a24d]/60 decoration-1 underline-offset-4 transition-colors duration-300 hover:text-[#241c10]"
                    >
                      Skip for now
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
