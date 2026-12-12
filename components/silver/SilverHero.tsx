"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowDown, Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/icons";
import { BilingualHeading } from "@/components/site/BilingualHeading";
import { site, waLink } from "@/lib/site";
import { silverMeta } from "@/lib/content/silver";

/**
 * The 3D scene is a separate chunk so the hero copy, fonts and poster paint
 * first. It is only requested once the container is near the viewport, and it
 * is never requested when the visitor prefers reduced motion or the browser has
 * no WebGL.
 */
const SilverBalanceScene = dynamic(() => import("@/components/silver/SilverBalanceScene"), {
  ssr: false,
  loading: () => null,
});

const POSTER = "/images/silver/silver-balance.jpg";

const silverWhatsApp =
  "Hello AK Gold Company, I would like to sell silver. Please share the silver rate today and the nearest branch.";

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") ??
        canvas.getContext("webgl") ??
        canvas.getContext("experimental-webgl"),
    );
  } catch {
    return false;
  }
}

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
  cancelIdleCallback?: (handle: number) => void;
};

export function SilverHero() {
  const holder = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [inView, setInView] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!supportsWebGL()) return;

    const node = holder.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Let the copy, fonts and poster paint before the 3D chunk is fetched.
  useEffect(() => {
    if (!inView) return;
    const w = window as IdleWindow;
    let cancelled = false;
    const start = () => {
      if (!cancelled) setMounted(true);
    };
    if (w.requestIdleCallback) {
      const handle = w.requestIdleCallback(start, { timeout: 1400 });
      return () => {
        cancelled = true;
        w.cancelIdleCallback?.(handle);
      };
    }
    const timer = window.setTimeout(start, 700);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [inView]);

  // Pause the render loop when the hero is scrolled away.
  useEffect(() => {
    const node = holder.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.01 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="grain relative isolate overflow-hidden bg-ink pb-12 pt-24 sm:pb-16 sm:pt-28 lg:pb-20 lg:pt-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(58%_48%_at_72%_28%,rgba(216,178,100,0.14),transparent_72%)]" />
      <div className="pointer-events-none absolute -left-40 top-32 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(216,178,100,0.08),transparent_70%)] blur-2xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Copy — second on phones, first on desktop */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold/70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold-bright" />
              </span>
              <p className="eyebrow">{silverMeta.eyebrow}</p>
            </div>

            <BilingualHeading
              as="h1"
              className="mt-5 font-display text-bone"
              te="హైదరాబాద్‌లో వెండి కొనుగోలుదారులు"
            >
              {silverMeta.h1}
            </BilingualHeading>

            <p className="mt-3 font-display text-[clamp(1.55rem,1.25rem+1.5vw,2.6rem)] italic leading-[1.15] tracking-[-0.01em] text-gold-gradient">
              {silverMeta.tagline}
            </p>

            <p className="mt-5 max-w-[34rem] text-[0.95rem] leading-[1.8] text-ash sm:text-[1rem]">
              {silverMeta.intro}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#silver-enquiry"
                className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-[linear-gradient(135deg,#f9edd2,#e0bd76_38%,#c79b45_68%,#8f6a24)] px-6 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-on-gold shadow-[0_20px_45px_-22px_rgba(216,178,100,0.8)] transition-all duration-500 hover:brightness-[1.06] sm:w-auto"
              >
                <ArrowDown className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-y-0.5" strokeWidth={1.8} aria-hidden="true" />
                Get Silver Valuation
              </a>
              <a
                href={site.phoneHref}
                data-track="call"
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full border border-line px-6 text-[0.68rem] uppercase tracking-[0.16em] text-bone/90 transition-colors hover:border-gold/45 hover:text-gold-bright sm:w-auto"
              >
                <Phone className="h-3.5 w-3.5 text-gold" strokeWidth={1.7} aria-hidden="true" />
                Call Now
              </a>
              <a
                href={waLink(silverWhatsApp)}
                target="_blank"
                rel="noopener noreferrer"
                data-track="whatsapp"
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full border border-line bg-veil-soft px-6 text-[0.68rem] uppercase tracking-[0.16em] text-bone/90 transition-colors hover:border-gold/45 hover:text-gold-bright sm:w-auto"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 text-gold" />
                WhatsApp Us
              </a>
            </div>

            <p className="mt-5 text-[0.9375rem] leading-relaxed text-ash">{silverMeta.heroNote}</p>
          </div>

          {/* 3D stage — first on phones */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <div
              ref={holder}
              className="relative isolate aspect-[4/3] w-full overflow-hidden rounded-[1.6rem] border border-gold/20 bg-[radial-gradient(70%_65%_at_50%_38%,#241c12_0%,#14100b_55%,#0a0806_100%)] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.65)] sm:aspect-[16/11] lg:aspect-[5/4]"
            >
              {/* Static poster: paints instantly and stays for reduced motion,
                  no WebGL, or a slow connection. */}
              <Image
                src={POSTER}
                alt="Traditional brass weighing balance with silver bars, coins and a silver anklet on one pan and brass calibration weights on the other"
                fill
                priority
                sizes="(min-width: 1024px) 46vw, 92vw"
                className={`object-cover transition-opacity duration-700 ${
                  mounted && visible ? "opacity-0" : "opacity-100"
                }`}
              />

              {mounted && (
                <div className="absolute inset-0">
                  <SilverBalanceScene />
                </div>
              )}

              <div className="pointer-events-none absolute inset-0 rounded-[1.6rem] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),inset_0_0_80px_rgba(0,0,0,0.45)]" />
              <span className="pointer-events-none absolute left-4 top-4 rounded-full border border-gold/25 bg-black/30 px-3 py-1.5 text-[0.5rem] uppercase tracking-[0.22em] text-champagne/90 backdrop-blur-sm">
                Silver · weight and purity
              </span>
            </div>
            <p className="mt-3 text-center text-[0.55rem] uppercase tracking-[0.2em] text-ash lg:text-left">
              Traditional brass balance — silver on one pan, brass weights on the other
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
