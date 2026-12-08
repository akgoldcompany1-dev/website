"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { teluguHeadingFor } from "@/lib/headings-te";

/**
 * A heading that alternates between its English and Telugu text.
 *
 * Both languages are rendered into the HTML inside the same heading element, so
 * crawlers and screen readers still get a real heading (the Telugu copy is
 * aria-hidden and the English stays the accessible name). The two layers sit in
 * one grid cell, which means the element is always as tall as the taller
 * language: switching can never reflow the page.
 */

const PHRASE_MS = 5000;
/** A resume shorter than this feels like a flash, so clamp it. */
const MIN_RESUME_MS = 1200;

type HeadingTag = "h1" | "h2" | "h3" | "h4";

function readableText(node: ReactNode): string {
  if (node === null || node === undefined || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(readableText).join("");
  if (typeof node === "object") {
    const element = node as { type?: unknown; props?: { children?: ReactNode } };
    // A line break separates two headline lines; without a space the lookup
    // key would read "Trust builthon gold".
    if (element.type === "br") return " ";
    return readableText(element.props?.children);
  }
  return "";
}

export function BilingualHeading({
  as = "h2",
  className = "",
  children,
  te,
  pauseOnTap = true,
}: {
  as?: HeadingTag;
  className?: string;
  children: ReactNode;
  /** Explicit Telugu copy; otherwise resolved from lib/headings-te. */
  te?: string;
  pauseOnTap?: boolean;
}) {
  const telugu = te ?? teluguHeadingFor(readableText(children));
  const reduced = useReducedMotion();
  const [showTe, setShowTe] = useState(false);
  const [paused, setPaused] = useState(false);
  // Active until the observer says otherwise: if IntersectionObserver never
  // reports (a background tab, an older browser), headings still cycle.
  const [inView, setInView] = useState(true);
  const nodeRef = useRef<HTMLHeadingElement | null>(null);
  const remainingRef = useRef(PHRASE_MS);
  const startedRef = useRef(0);

  // Only run the cycle while the heading is near the viewport.
  useEffect(() => {
    const node = nodeRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries.some((entry) => entry.isIntersecting)),
      { rootMargin: "15% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!telugu || reduced || paused || !inView) return;
    startedRef.current = Date.now();
    const timer = window.setTimeout(() => {
      remainingRef.current = PHRASE_MS;
      setShowTe((current) => !current);
    }, remainingRef.current);
    return () => window.clearTimeout(timer);
  }, [telugu, reduced, paused, inView, showTe]);

  const toggle = useCallback(() => {
    if (!telugu || !pauseOnTap) return;
    // With reduced motion there is no cycle to pause, so a tap simply swaps
    // languages with no transition.
    if (reduced) {
      setShowTe((current) => !current);
      return;
    }
    setPaused((current) => {
      if (!current) {
        remainingRef.current = Math.max(
          MIN_RESUME_MS,
          remainingRef.current - (Date.now() - startedRef.current),
        );
      }
      return !current;
    });
  }, [pauseOnTap, reduced, telugu]);

  const Tag = as;

  return (
    <Tag
      ref={(node) => {
        nodeRef.current = node;
      }}
      className={`bilingual-head ${className}`}
      data-lang={showTe ? "te" : "en"}
      data-paused={paused && telugu ? "" : undefined}
      onClick={telugu && pauseOnTap ? toggle : undefined}
    >
      <span className="bilingual-layer" data-active={!showTe}>
        {children}
      </span>
      {telugu ? (
        <span className="bilingual-layer" lang="te" aria-hidden="true" data-active={showTe}>
          {telugu}
        </span>
      ) : null}
    </Tag>
  );
}
