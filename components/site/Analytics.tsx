"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { GA4_ID } from "@/lib/analytics";

/**
 * Google Analytics 4 loader.
 *
 * Renders nothing at all when NEXT_PUBLIC_GA4_ID is unset, so the site ships
 * without any third-party script until the owner connects a property. The
 * Measurement ID is public by design (it appears in every GA4-enabled page).
 */
export function Analytics() {
  const pathname = usePathname();
  const firstRender = useRef(true);

  useEffect(() => {
    if (!GA4_ID) return;
    // The initial config() already sends the first page_view.
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const w = window as Window & { gtag?: (...args: unknown[]) => void };
    w.gtag?.("event", "page_view", {
      page_path: pathname,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [pathname]);

  if (!GA4_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA4_ID}',{send_page_view:true});`}
      </Script>
    </>
  );
}
