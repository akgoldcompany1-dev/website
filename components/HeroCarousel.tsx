"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import {
  HERO_SLIDES,
  LANGUAGE_MS,
  LOOP_MS,
  SLIDE_MS,
  type HeroSlide,
  type QuoteSegment,
} from "@/lib/hero-carousel";

/**
 * The hero's right-hand visual: a slow, cinematic carousel of real customers.
 *
 * The image and the language both come from one elapsed-milliseconds clock, so
 * they can never fall out of step. Pausing freezes that clock (it is kept in a
 * ref, not thrown away), which is what makes a resume continue from exactly
 * where it stopped instead of restarting the slide.
 */

type Phase = { slide: number; language: "en" | "te" };

const phaseAt = (elapsed: number): Phase => ({
  slide: Math.floor(elapsed / SLIDE_MS) % HERO_SLIDES.length,
  language: elapsed % SLIDE_MS < LANGUAGE_MS ? "en" : "te",
});

function segmentsFor(slide: HeroSlide, language: Phase["language"]) {
  return slide[language];
}

type SegmenterCtor = new (
  locale?: string,
  options?: { granularity: "grapheme" },
) => { segment: (input: string) => Iterable<{ segment: string }> };

const SegmenterImpl = (Intl as unknown as { Segmenter?: SegmenterCtor })
  .Segmenter;
const graphemeSegmenter = SegmenterImpl
  ? new SegmenterImpl(undefined, { granularity: "grapheme" })
  : null;

/**
 * Splits a sentence into the smallest units that are safe to reveal on their
 * own. Splitting Telugu by code point would tear conjuncts apart and draw
 * dotted circles, so graphemes are used and any cluster that ends on a virama
 * or joiner is kept with the consonant that follows it.
 */
function revealTokens(text: string): string[] {
  if (!graphemeSegmenter) return Array.from(text);
  const raw = Array.from(graphemeSegmenter.segment(text), (part) => part.segment);
  const tokens: string[] = [];
  for (let index = 0; index < raw.length; index += 1) {
    let token = raw[index];
    while (/[\u0C4D\u200C\u200D]$/u.test(token) && index + 1 < raw.length) {
      index += 1;
      token += raw[index];
    }
    tokens.push(token);
  }
  return tokens;
}

/**
 * Types the quote out, one grapheme at a time, with a gold caret.
 *
 * An invisible copy of the finished sentence holds the layout, so the block
 * never grows while the text is being typed and nothing below it moves. Each
 * accent segment stays a single element, which keeps its gold gradient smooth
 * across the phrase rather than restarting on every letter.
 */
function TypedQuote({
  segments,
  language,
  paused,
  animate,
}: {
  segments: QuoteSegment[];
  language: Phase["language"];
  paused: boolean;
  animate: boolean;
}) {
  const groups = segments.map((segment) => ({
    segment,
    tokens: revealTokens(segment.text),
  }));
  const total = groups.reduce((count, group) => count + group.tokens.length, 0);
  // Both languages finish well inside their five seconds; Telugu holds each
  // grapheme a little longer because its clusters carry more detail.
  const step = language === "te" ? 88 : 62;

  const [typed, setTyped] = useState(animate ? 0 : total);
  const typedRef = useRef(typed);
  const progressRef = useRef(animate ? 0 : total);

  // A timer rather than requestAnimationFrame: the clock measures real elapsed
  // time, so a tab that stops compositing still finishes the sentence instead
  // of holding it half typed.
  useEffect(() => {
    if (!animate || paused || typedRef.current >= total) return;
    let last = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      const delta = now - last;
      last = now;
      // Ignore a long suspended-tab gap, exactly like the master clock.
      if (delta < 5000) progressRef.current += delta / step;
      const next = Math.min(total, Math.floor(progressRef.current));
      if (next !== typedRef.current) {
        typedRef.current = next;
        setTyped(next);
      }
    }, 55);
    return () => window.clearInterval(timer);
  }, [animate, paused, step, total]);

  const full = segments.map((segment) => segment.text).join("");
  let offset = 0;
  const live = groups.map(({ segment, tokens }, index) => {
    const take = Math.min(tokens.length, Math.max(0, typed - offset));
    offset += tokens.length;
    if (!take) return null;
    const visible = tokens.slice(0, take).join("");
    return segment.accent ? (
      <span key={index} className="text-gold-gradient hc-accent">
        {visible}
      </span>
    ) : (
      <span key={index}>{visible}</span>
    );
  });

  return (
    <p className="hc-quote" lang={language === "te" ? "te" : undefined}>
      <span className="hc-type" aria-hidden="true">
        <span className="hc-type-full">{full}</span>
        <span className="hc-type-live">
          {live}
          {animate ? <span className="hc-caret" /> : null}
        </span>
      </span>
      <span className="hc-sr">{full}</span>
    </p>
  );
}

export function HeroCarousel({
  variant = "inline",
  className = "",
}: {
  variant?: "stage" | "inline";
  className?: string;
}) {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<Phase>({ slide: 0, language: "en" });
  // null means "follow the visitor's motion preference".
  const [playing, setPlaying] = useState<boolean | null>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const elapsedRef = useRef(0);
  const nodeRef = useRef<HTMLDivElement | null>(null);

  const paused = playing === null ? Boolean(reduced) : !playing;
  const running = !paused && !hovered && !focused;
  const active = HERO_SLIDES[phase.slide];
  const quote = segmentsFor(active, phase.language);

  // One interval drives the whole loop. It is torn down whenever the carousel
  // is paused or unmounted, and the elapsed position survives in the ref.
  useEffect(() => {
    if (!running) return;
    let last = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      const delta = now - last;
      last = now;
      // Count real time even when the browser throttles background timers to
      // one tick a second; only a long sleep (tab suspended) is ignored.
      if (delta < 5000) {
        elapsedRef.current = (elapsedRef.current + delta) % LOOP_MS;
      }
      const next = phaseAt(elapsedRef.current);
      setPhase((current) =>
        current.slide === next.slide && current.language === next.language
          ? current
          : next,
      );
    }, 120);
    return () => window.clearInterval(timer);
  }, [running]);

  const jumpTo = useCallback((index: number) => {
    elapsedRef.current = index * SLIDE_MS;
    setPhase({ slide: index, language: "en" });
  }, []);

  return (
    <div
      ref={nodeRef}
      data-variant={variant}
      data-paused={paused ? "" : undefined}
      className={`hero-carousel ${className}`}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={(event) => {
        // Only a keyboard-visible focus pauses the loop: a mouse click on a dot
        // should not leave the carousel frozen after the pointer moves away.
        const target = event.target as HTMLElement;
        setFocused(
          typeof target.matches === "function" &&
            target.matches(":focus-visible"),
        );
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setFocused(false);
        }
      }}
    >
      <div className="hc-inner">
        <div className="hc-frame">
          <div className="hc-ambient" aria-hidden="true" />
          <div className="hc-track">
            {HERO_SLIDES.map((slide, index) => {
              const isActive = index === phase.slide;
              const side =
                index === phase.slide
                  ? "center"
                  : index < phase.slide
                    ? "left"
                    : "right";
              return (
                <div
                  key={slide.id}
                  className="hc-slide"
                  data-active={isActive ? "" : undefined}
                  data-pos={side}
                  aria-hidden={!isActive}
                >
                  <div
                    className="hc-float"
                    style={{ animationDelay: `${index * -2.4}s` }}
                  >
                    <Image
                      src={slide.image}
                      alt={slide.alt}
                      width={slide.width}
                      height={slide.height}
                      sizes="(min-width: 1536px) 680px, (min-width: 1280px) 660px, (min-width: 1024px) 420px, 92vw"
                      loading={index === 0 && variant === "stage" ? "eager" : "lazy"}
                      className="hc-image"
                      draggable={false}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="hc-caption">
          <div className="hc-quote-wrap">
            <TypedQuote
              key={`${active.id}-${phase.language}`}
              segments={quote}
              language={phase.language}
              paused={!running}
              animate={!reduced}
            />
          </div>

          <div className="hc-controls">
            <div className="hc-dots" role="group" aria-label="Hero highlights">
              {HERO_SLIDES.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  className="hc-dot"
                  aria-label={`Show highlight ${index + 1} of ${HERO_SLIDES.length}`}
                  aria-current={index === phase.slide ? "true" : undefined}
                  onClick={() => jumpTo(index)}
                />
              ))}
            </div>
            <button
              type="button"
              className="hc-toggle"
              data-paused={paused ? "" : undefined}
              aria-label={paused ? "Play hero highlights" : "Pause hero highlights"}
              onClick={() => {
                // Starting deliberately overrides a keyboard focus pause.
                if (paused) setFocused(false);
                setPlaying(paused);
              }}
            >
              {paused ? (
                <Play className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
              ) : (
                <Pause className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
