"use client";

import { Check, Loader2, Send } from "lucide-react";
import { useState } from "react";
import { site, waLink } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";
import { BilingualHeading } from "@/components/site/BilingualHeading";

type Errors = {
  name?: string;
  phone?: string;
  message?: string;
};

export function ContactForm() {
  const [values, setValues] = useState({ name: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [waHref, setWaHref] = useState("");
  const [sending, setSending] = useState(false);

  const update = (field: keyof typeof values, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validate = (): Errors => {
    const next: Errors = {};
    if (values.name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    const digits = values.phone.replace(/\D/g, "");
    const local = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
    if (!/^[6-9]\d{9}$/.test(local)) {
      next.phone = "Enter a valid 10-digit mobile number.";
    }
    if (values.message.trim().length < 5) {
      next.message = "Tell us a little about your gold (at least 5 characters).";
    }
    return next;
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSending(true);

    const message = [
      "New enquiry — AK Gold Company",
      `Name: ${values.name.trim()}`,
      `Phone: ${values.phone.trim()}`,
      `Message: ${values.message.trim()}`,
    ].join("\n");

    const href = waLink(message);
    setWaHref(href);
    window.setTimeout(() => {
      setSending(false);
      setSent(true);
      window.open(href, "_blank", "noopener,noreferrer");
      trackEvent("form", { form_id: "contact", method: "whatsapp" });
    }, 450);
  };

  const reset = () => {
    setValues({ name: "", phone: "", message: "" });
    setErrors({});
    setSent(false);
    setWaHref("");
  };

  if (sent) {
    return (
      <div
        role="status"
        className="glass glass-gold glass-edge flex min-h-[26rem] flex-col items-start justify-center rounded-[1.5rem] p-8 sm:p-10"
      >
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/35 bg-gold/10 text-gold-bright">
          <Check className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
        </span>
        <BilingualHeading as="h3" className="mt-6 font-display text-[1.7rem] leading-tight text-bone">
          Your message is ready to send.
        </BilingualHeading>
        <p className="mt-3 max-w-sm text-[0.9rem] leading-[1.8] text-ash">
          We have opened WhatsApp with your details filled in. Press send there
          and our team will reply with the current gold rate and process.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="link"
            className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#f9edd2,#d8b264_45%,#a67c2c)] px-5 py-3 text-[0.6rem] uppercase tracking-[0.2em] text-on-gold"
          >
            Open WhatsApp
          </a>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center rounded-full border border-line px-5 py-3 text-[0.6rem] uppercase tracking-[0.2em] text-bone/70 transition-colors hover:text-bone"
          >
            Send another
          </button>
        </div>
        <p className="mt-6 text-[0.58rem] uppercase tracking-[0.22em] text-ash">
          Or call {site.phoneDisplay}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="glass glass-gold relative overflow-hidden rounded-[1.5rem] p-6 sm:p-8"
    >
      <span className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gold/10 blur-3xl" />

      <div className="relative flex items-center justify-between">
        <BilingualHeading as="h3" className="font-display text-[1.35rem] text-bone">
          Send an enquiry
        </BilingualHeading>
        <span className="text-[0.52rem] uppercase tracking-[0.26em] text-ash">
          Step 01
        </span>
      </div>
      <p className="relative mt-2 text-[0.82rem] leading-relaxed text-ash">
        Share a few details and we will continue the conversation on WhatsApp.
      </p>

      <div className="relative mt-7 space-y-5">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-[0.55rem] uppercase tracking-[0.28em] text-ash"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            placeholder="Your full name"
            className={`mt-2.5 w-full rounded-xl border bg-veil px-4 py-3.5 text-[0.9rem] text-bone outline-none transition-all duration-400 placeholder:text-ash focus:bg-veil-strong ${
              errors.name
                ? "border-danger/60"
                : "border-line focus:border-gold/55"
            }`}
          />
          {errors.name && (
            <p id="contact-name-error" className="mt-2 text-[0.72rem] text-danger">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-[0.55rem] uppercase tracking-[0.28em] text-ash"
          >
            Phone number
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "contact-phone-error" : undefined}
            placeholder="10-digit mobile number"
            className={`mt-2.5 w-full rounded-xl border bg-veil px-4 py-3.5 text-[0.9rem] text-bone tabular-nums outline-none transition-all duration-400 placeholder:text-ash focus:bg-veil-strong ${
              errors.phone
                ? "border-danger/60"
                : "border-line focus:border-gold/55"
            }`}
          />
          {errors.phone && (
            <p id="contact-phone-error" className="mt-2 text-[0.72rem] text-danger">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-[0.55rem] uppercase tracking-[0.28em] text-ash"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            placeholder="What would you like to sell, and roughly how much?"
            className={`mt-2.5 w-full resize-none rounded-xl border bg-veil px-4 py-3.5 text-[0.9rem] leading-relaxed text-bone outline-none transition-all duration-400 placeholder:text-ash focus:bg-veil-strong ${
              errors.message
                ? "border-danger/60"
                : "border-line focus:border-gold/55"
            }`}
          />
          {errors.message && (
            <p id="contact-message-error" className="mt-2 text-[0.72rem] text-danger">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={sending}
        data-cursor="link"
        className="group relative mt-7 inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-[linear-gradient(135deg,#f9edd2,#e0bd76_38%,#c79b45_68%,#8f6a24)] px-6 py-3.5 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-on-gold transition-all duration-500 hover:brightness-[1.06] disabled:opacity-70"
      >
        {sending ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={1.8} aria-hidden="true" />
        ) : (
          <Send className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
        )}
        {sending ? "Preparing" : "Send via WhatsApp"}
      </button>

      <p className="mt-4 text-center text-[0.6rem] leading-relaxed tracking-[0.08em] text-ash">
        Your details are only used to prepare this message — nothing is stored on
        this website.
      </p>
    </form>
  );
}
