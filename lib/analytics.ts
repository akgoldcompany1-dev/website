/**
 * Conversion tracking.
 *
 * Two Google products share one tag:
 *  - Google Ads (AW-18626517686), which receives the "Contact" conversion when
 *    someone taps a call button. `reportCallConversion` calls gtag directly.
 *  - GA4, which is silent unless the owner sets NEXT_PUBLIC_GA4_ID.
 *
 * Do NOT add a Google Ads conversion tag for `phone_click` inside GTM
 * (container GTM-TFSJHMH8): the conversion is already sent from this file, and
 * a GTM tag on the same click would count every call twice.
 */

export type ConversionAction = "call" | "whatsapp" | "directions" | "form";

/**
 * Google Ads tag and "Contact" conversion label. Both values are public: they
 * are printed in the page source of every Ads-enabled site.
 */
export const GOOGLE_ADS_ID =
  process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "AW-18626517686";
export const GOOGLE_ADS_CONVERSION_LABEL = "uLrZCPqM8skdELa16LFF";
export const GOOGLE_ADS_SEND_TO = `${GOOGLE_ADS_ID}/${GOOGLE_ADS_CONVERSION_LABEL}`;

/** Maps an internal conversion action to the dataLayer event name GTM expects. */
const EVENT_NAMES: Record<ConversionAction, string> = {
  call: "phone_click",
  whatsapp: "whatsapp_click",
  directions: "directions_click",
  form: "generate_lead",
};

/** Empty string until the owner sets the Measurement ID (G-XXXXXXX). */
export const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID ?? "";

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

export function trackEvent(
  action: ConversionAction,
  params: Record<string, unknown> = {},
) {
  if (typeof window === "undefined") return;

  const name = EVENT_NAMES[action];
  const base = {
    conversion_action: action,
    page_path: window.location.pathname,
    ...params,
  };

  const w = window as AnalyticsWindow;
  w.dataLayer = w.dataLayer ?? [];
  w.dataLayer.push({ event: name, ...base });
  try {
    w.gtag?.("event", name, base);
  } catch {
    // Analytics must never break the page or the call link.
  }
}

/**
 * A second event inside this window is a double tap on the same button, not two
 * calls, so it is dropped.
 */
const CALL_DEDUPE_MS = 1200;
let lastCallAt = 0;

/**
 * Sends the Google Ads "Contact" conversion for a call click.
 *
 * The tap is never blocked and never delayed: the browser follows the `tel:`
 * link on its own, and this only queues a hit in the background. Returns false
 * when the click was suppressed as a duplicate or when gtag threw.
 */
export function reportCallConversion(linkUrl?: string): boolean {
  if (typeof window === "undefined") return false;

  const now = Date.now();
  if (now - lastCallAt < CALL_DEDUPE_MS) return false;
  lastCallAt = now;

  const w = window as AnalyticsWindow;
  const payload: Record<string, unknown> = { send_to: GOOGLE_ADS_SEND_TO };
  if (linkUrl) payload.link_url = linkUrl;

  try {
    w.dataLayer = w.dataLayer ?? [];
    if (typeof w.gtag === "function") {
      w.gtag("event", "conversion", payload);
    } else {
      // gtag.js has not booted yet, so queue the command the same way the
      // Google snippet does and let the tag pick it up on load.
      w.dataLayer.push(["event", "conversion", payload]);
    }
    return true;
  } catch {
    // A tracking failure must not stop the dialer from opening.
    return false;
  }
}
