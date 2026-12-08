"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BilingualHeading } from "@/components/site/BilingualHeading";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px -8% 0px" }}
      transition={{ duration: 0.95, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function Magnetic({
  children,
  strength = 9,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;

    const move = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const y = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      el.style.transform = `translate3d(${(x * strength).toFixed(2)}px, ${(y * strength).toFixed(2)}px, 0)`;
    };

    const reset = () => {
      el.style.transform = "translate3d(0, 0, 0)";
    };

    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", reset);

    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", reset);
    };
  }, [reduced, strength]);

  return (
    <span
      ref={ref}
      className={`inline-block transition-transform duration-300 ease-out ${className}`}
    >
      {children}
    </span>
  );
}

export function SectionHead({
  index,
  eyebrow,
  title,
  te,
  copy,
  align = "left",
  className = "",
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  /** Telugu title, when the English title is markup the dictionary cannot match. */
  te?: string;
  copy?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={`${align === "center" ? "mx-auto text-center" : ""} ${className}`}
    >
      <Reveal>
        <div
          className={`flex items-center gap-4 ${
            align === "center" ? "justify-center" : ""
          }`}
        >
          <span className="text-[0.6rem] tracking-[0.4em] text-gold-bright tabular-nums">
            {index}
          </span>
          <span className="h-px w-10 bg-gradient-to-r from-gold/60 to-transparent" />
          <span className="eyebrow">{eyebrow}</span>
        </div>
      </Reveal>
      <Reveal delay={0.06}>
        <BilingualHeading as="h2" className="mt-6 font-display text-bone" te={te}>
          {title}
        </BilingualHeading>
      </Reveal>
      {copy && (
        <Reveal delay={0.12}>
          <p
            className={`mt-6 text-[1.125rem] leading-[1.75] text-ash ${
              align === "center" ? "mx-auto max-w-2xl" : "max-w-xl"
            }`}
          >
            {copy}
          </p>
        </Reveal>
      )}
    </div>
  );
}

const shared =
  "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3.5 text-[1rem] font-semibold uppercase tracking-[0.08em] transition-all duration-500 sm:px-7";

const variants = {
  primary:
    "bg-[linear-gradient(135deg,#f9edd2_0%,#e0bd76_38%,#c79b45_68%,#8f6a24_100%)] text-on-gold shadow-[0_20px_45px_-20px_rgba(216,178,100,0.75),inset_0_1px_0_rgba(255,255,255,0.6)] hover:shadow-[0_26px_60px_-18px_rgba(216,178,100,0.9)] hover:brightness-[1.06]",
  glass:
    "glass glass-edge glass-gold text-bone hover:text-gold-bright",
  quiet:
    "border border-line bg-veil text-bone/85 hover:border-gold/40 hover:text-gold-bright",
} as const;

export function CtaLink({
  href,
  children,
  variant = "primary",
  external = false,
  ariaLabel,
  className = "",
  icon = true,
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  external?: boolean;
  ariaLabel?: string;
  className?: string;
  icon?: boolean;
}) {
  return (
    <Magnetic className="inline-block">
      <a
        href={href}
        aria-label={ariaLabel}
        data-cursor="link"
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        className={`${shared} ${variants[variant]} ${className}`}
      >
        <span className="relative z-10">{children}</span>
        {icon && (
          <ArrowUpRight
            aria-hidden="true"
            className="relative z-10 h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            strokeWidth={1.6}
          />
        )}
        {variant === "primary" && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(100deg,transparent,rgba(255,255,255,0.55),transparent)] transition-transform duration-[1100ms] ease-out group-hover:translate-x-full"
          />
        )}
      </a>
    </Magnetic>
  );
}

export function GoldRule({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`hairline ${className}`} />;
}

export function Stars({
  rating,
  size = 12,
  className = "",
}: {
  rating: number;
  size?: number;
  className?: string;
}) {
  return (
    <span
      role="img"
      className={`inline-flex items-center gap-1 ${className}`}
      aria-label={`Rated ${rating.toFixed(1)} out of 5`}
    >
      {Array.from({ length: 5 }).map((_, i) => {
        const fill = Math.max(0, Math.min(1, rating - i));
        return (
          <svg
            key={i}
            width={size}
            height={size}
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="shrink-0"
          >
            <defs>
              <linearGradient id={`star-${i}-${size}-${rating}`} x1="0" x2="1" y1="0" y2="0">
                <stop offset={`${fill * 100}%`} stopColor="var(--star-fill)" />
                <stop offset={`${fill * 100}%`} stopColor="var(--star-empty)" />
              </linearGradient>
            </defs>
            <path
              d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4 6.2 20.5l1.1-6.5L2.6 9.4l6.5-.9L12 2.6Z"
              fill={`url(#star-${i}-${size}-${rating})`}
            />
          </svg>
        );
      })}
    </span>
  );
}
