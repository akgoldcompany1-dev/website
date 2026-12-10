/**
 * Conversion tracking.
 *
 * Nothing is loaded and nothing is sent unless the owner has connected a GA4
 * property through NEXT_PUBLIC_GA4_ID. Every conversion pushes a plain object to
 * `dataLayer` (so GTM can pick it up) and calls `gtag()` when GA4 is present.
 *
 * Google Ads conversion tracking is configured in GTM (container GTM-KR9TGQ79)
 * using the dataLayer event names below. Do not hardcode conversion IDs/labels
 * here; GTM owns the Google Ads conversion tag.
 */

export type ConversionAction = "call" | "whatsapp" | "directions" | "form";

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
  w.gtag?.("event", name, base);
}
