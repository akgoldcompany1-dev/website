"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useFinePointer } from "@/lib/hooks";
import { Logo } from "@/components/Logo";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-[linear-gradient(90deg,var(--gold-deep),var(--gold)_40%,var(--champagne)_60%,var(--gold-deep))]"
    />
  );
}

export function CustomCursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const active = fine && !reduced;

  useEffect(() => {
    if (!active) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    document.documentElement.classList.add("cursor-none");

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let frame = 0;
    let hovering = false;

    const move = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      const el = event.target as HTMLElement | null;
      hovering = Boolean(
        el?.closest("a, button, [data-cursor], input, textarea, select"),
      );
      ring.style.opacity = "1";
      dot.style.opacity = "1";
    };

    const leave = () => {
      ring.style.opacity = "0";
      dot.style.opacity = "0";
    };

    const loop = () => {
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;
      const scale = hovering ? 1.9 : 1;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`;
      ring.style.borderColor = hovering
        ? "rgba(244,220,159,0.9)"
        : "rgba(216,178,100,0.45)";
      frame = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerleave", leave);
    frame = requestAnimationFrame(loop);

    return () => {
      document.documentElement.classList.remove("cursor-none");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(frame);
    };
  }, [active]);

  if (!active) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[95] hidden lg:block">
      <div
        ref={ringRef}
        className="fixed left-0 top-0 h-9 w-9 rounded-full border opacity-0 transition-[border-color,opacity] duration-300"
        style={{ borderColor: "rgba(216,178,100,0.45)" }}
      />
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-[5px] w-[5px] rounded-full bg-gold-bright opacity-0"
      />
    </div>
  );
}

export function Preloader() {
  // Nothing is server-rendered here. The intro only mounts when it actually
  // needs to play, so repeat visits never flash an overlay over the hero.
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("akgold-intro") === "1";

    if (reduced || seen) return;

    setEnabled(true);
    document.documentElement.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      sessionStorage.setItem("akgold-intro", "1");
      setVisible(false);
      document.documentElement.style.overflow = "";
    }, 1500);

    return () => {
      window.clearTimeout(timer);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {enabled && visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center gap-8 bg-ink"
        >
          <div className="vignette pointer-events-none absolute inset-0 opacity-70" />
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <Logo variant="full" className="h-16 sm:h-20" />
          </motion.div>
          <div className="relative h-px w-40 overflow-hidden bg-line">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              transition={{ duration: 1.35, ease: [0.4, 0, 0.2, 1] }}
              className="h-full w-full bg-[linear-gradient(90deg,var(--gold-deep),var(--gold)_70%,var(--champagne))]"
            />
          </div>
          <span className="text-[0.55rem] uppercase tracking-[0.45em] text-ash">
            Telangana · India
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
