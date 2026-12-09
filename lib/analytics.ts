/**
 * Conversion tracking.
 *
 * Nothing is loaded and nothing is sent unless the owner has connected a GA4
 * property through NEXT_PUBLIC_GA4_ID. Every conversion pushes a plain object to
 * `dataLayer` (so GTM can pick it up) and calls `gtag()` when GA4 is present.
 */

export type ConversionAction = "call" | "whatsapp" | "directions" | "form";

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

  const name = `ak_gold_${action}`;
  const base = {
    conversion_action: action,
    page_path: window.location.pathname,
    ...params,
  };

  const w = window as AnalyticsWindow;
  w.dataLayer = w.dataLayer ?? [];
  w.dataLayer.push({ event: name, ...base });
  w.gtag?.("event", name, base);

  // Google Ads conversion tracking (AW-11465348208 / Website traffic).
  // Fires only on meaningful conversion actions, not on every page view.
  w.gtag?.("event", "conversion", {
    send_to: "AW-11465348208/fHneCMjO2cUdEPCojdsq",
  });
}
