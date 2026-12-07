"use client";

import { useEffect } from "react";
import { trackEvent, type ConversionAction } from "@/lib/analytics";

const ACTIONS: ConversionAction[] = ["call", "whatsapp", "directions", "form"];

/**
 * Delegated click tracking for conversion buttons.
 *
 * Any element with `data-track="call" | "whatsapp" | "directions" | "form"`
 * records a conversion through `trackEvent`. Nothing is sent when no analytics
 * property is connected.
 */
export function TrackedActions() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const element = target?.closest?.("[data-track]");
      if (!element) return;

      const action = element.getAttribute("data-track") as ConversionAction | null;
      if (!action || !ACTIONS.includes(action)) return;

      trackEvent(action, {
        link_url:
          element instanceof HTMLAnchorElement ? element.href : undefined,
      });
    };

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
