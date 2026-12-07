import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { site, waLink } from "@/lib/site";

/**
 * Sticky action bar on phones. A gold seller on a mobile is one tap from a
 * call; without this, the fastest route is scrolling to a footer.
 */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-[55] border-t border-line bg-ink/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden">
      <div className="grid grid-cols-3 divide-x divide-line-soft">
        <a
          href={site.phoneHref}
          data-track="call"
          className="flex flex-col items-center gap-1 py-3 text-[0.55rem] uppercase tracking-[0.16em] text-bone/85"
        >
          <Phone className="h-4 w-4 text-gold" strokeWidth={1.6} aria-hidden="true" />
          Call
        </a>
        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          data-track="whatsapp"
          className="flex flex-col items-center gap-1 py-3 text-[0.55rem] uppercase tracking-[0.16em] text-bone/85"
        >
          <WhatsAppIcon className="h-4 w-4 text-gold" />
          WhatsApp
        </a>
        <Link
          href="/locations"
          className="flex flex-col items-center gap-1 py-3 text-[0.55rem] uppercase tracking-[0.16em] text-bone/85"
        >
          <MapPin className="h-4 w-4 text-gold" strokeWidth={1.6} aria-hidden="true" />
          Branches
        </Link>
      </div>
    </div>
  );
}
