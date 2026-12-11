"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { GA4_ID, GOOGLE_ADS_ID } from "@/lib/analytics";

/**
 * Google tag loader.
 *
 * One gtag.js request covers both Google products on the site: the Google Ads
 * tag that carries the "Contact" conversion (always on), and GA4 (on only when
 * NEXT_PUBLIC_GA4_ID is set). Loading one script and configuring both IDs in it
 * is what keeps the Google tag from being installed twice.
 *
 * Neither ID is a secret: both are printed in the page source.
 */
const TAG_ID = GA4_ID || GOOGLE_ADS_ID;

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

  const init = [
    "window.dataLayer=window.dataLayer||[];",
    "function gtag(){window.dataLayer.push(arguments);}",
    "window.gtag=window.gtag||gtag;",
    "gtag('js',new Date());",
    `gtag('config','${GOOGLE_ADS_ID}');`,
    GA4_ID ? `gtag('config','${GA4_ID}',{send_page_view:true});` : "",
  ].join("");

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${TAG_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-tag-init" strategy="afterInteractive">
        {init}
      </Script>
    </>
  );
}
