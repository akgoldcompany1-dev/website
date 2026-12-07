"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/lib/theme";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const reduced = useReducedMotion();
  const dark = theme === "dark";

  return (
    <div
      role="group"
      aria-label="Colour theme"
      className={`glass glass-edge relative flex h-10 shrink-0 items-center rounded-full p-1 ${className}`}
    >
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{ x: dark ? 32 : 0 }}
        transition={
          reduced
            ? { duration: 0 }
            : { type: "spring", stiffness: 420, damping: 34, mass: 0.7 }
        }
        className="absolute left-1 top-1 h-8 w-8 rounded-full bg-[linear-gradient(135deg,#f7e8c6,#c79b45_55%,#8f6a24)] shadow-[0_6px_16px_-6px_rgba(72,52,20,0.55),inset_0_1px_0_rgba(255,255,255,0.65)]"
      />

      <button
        type="button"
        onClick={() => setTheme("light")}
        aria-label="Switch to light mode"
        aria-pressed={!dark}
        title="Light mode"
        data-cursor="link"
        className={`relative z-10 inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-500 ${
          dark ? "text-ash hover:text-bone" : "text-on-gold"
        }`}
      >
        <Sun className="h-[0.95rem] w-[0.95rem]" strokeWidth={1.6} aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={() => setTheme("dark")}
        aria-label="Switch to dark mode"
        aria-pressed={dark}
        title="Dark mode"
        data-cursor="link"
        className={`relative z-10 inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-500 ${
          dark ? "text-on-gold" : "text-ash hover:text-bone"
        }`}
      >
        <Moon className="h-[0.9rem] w-[0.9rem]" strokeWidth={1.6} aria-hidden="true" />
      </button>
    </div>
  );
}
