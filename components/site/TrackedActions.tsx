"use client";

import { useEffect } from "react";
import {
  reportCallConversion,
  trackEvent,
  type ConversionAction,
} from "@/lib/analytics";

const ACTIONS: ConversionAction[] = ["call", "whatsapp", "directions", "form"];

/**
 * Delegated click tracking for conversion buttons, mounted once per page from
 * the root layout.
 *
 * It catches every element with `data-track` and every `tel:` link, so all call
 * buttons are covered, including the two branch contact buttons, the nav, the
 * footer and the floating and mobile action bars.
 *
 * The Google Ads "Contact" conversion fires for calls only — never on page
 * load and never on WhatsApp. Note that nothing calls preventDefault(): the
 * browser opens the dialer immediately, and the hit is sent in the background.
 * If gtag is missing or throws, the call still goes through.
 */
export function TrackedActions() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const element = target?.closest?.("[data-track],a[href^='tel:']");
      if (!element) return;

      const attr = element.getAttribute("data-track");
      const isPhoneLink =
        element instanceof HTMLAnchorElement &&
        element.href.toLowerCase().startsWith("tel:");

      const action: ConversionAction | null =
        attr && ACTIONS.includes(attr as ConversionAction)
          ? (attr as ConversionAction)
          : isPhoneLink
            ? "call"
            : null;
      if (!action) return;

      const linkUrl =
        element instanceof HTMLAnchorElement ? element.href : undefined;

      // Branch attribution: an explicit data-branch on the button or a parent
      // card wins; otherwise a click on a branch page is credited to that branch.
      const branchEl = element.closest?.("[data-branch]");
      const pathBranch = window.location.pathname.match(/^\/locations\/([^/]+)/)?.[1];
      const branch = branchEl?.getAttribute("data-branch") || pathBranch || undefined;

      if (action === "call") {
        // Sends AW-18626517686/uLrZCPqM8skdELa16LFF. Guarded against a
        // double tap producing two conversions.
        reportCallConversion(linkUrl);
      }

      trackEvent(action, {
        link_url: linkUrl,
        ...(branch ? { branch } : {}),
      });
    };

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
