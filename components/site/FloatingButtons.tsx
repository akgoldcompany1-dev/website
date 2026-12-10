"use client";

import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { site, waLink } from "@/lib/site";

export function FloatingButtons() {
  return (
    <div className="fixed bottom-20 right-4 z-[60] flex flex-col gap-3 sm:bottom-6 sm:right-6">
      <a
        href={site.phoneHref}
        data-track="call"
        aria-label="Call AK Gold Company"
        className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-ink/90 text-gold-bright shadow-lg backdrop-blur-md transition-transform hover:scale-105"
      >
        <Phone className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
      </a>
      <a
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        data-track="whatsapp"
        aria-label="Chat on WhatsApp"
        className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
}