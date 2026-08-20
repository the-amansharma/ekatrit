import { motion } from "motion/react";
import { cn } from "@/lib/utils";

/** Animated gold honour line. */
export function GoldRule({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.span
      aria-hidden
      initial={{ scaleX: 0, opacity: 0 }}
      animate={{ scaleX: 1, opacity: 1 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn("gold-rule block origin-left", className)}
    />
  );
}

/** Soft breathing glow for “covered”. */
export function SoftPulse({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("pointer-events-none absolute -inset-1 rounded-full bg-success/35 blur-md animate-soft-pulse", className)}
    />
  );
}

/** Plaque light sweep. */
export function Shimmer({ className }: { className?: string }) {
  return <span aria-hidden className={cn("shimmer-sweep pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]", className)} />;
}

/** Brand hands mark — graphic accent from the logo language. */
export function HandsMark({ className, tone = "gold" }: { className?: string; tone?: "gold" | "navy" }) {
  const fill = tone === "gold" ? "oklch(0.7 0.11 82)" : "oklch(0.33 0.062 250)";
  return (
    <svg viewBox="0 0 64 40" className={cn("shrink-0", className)} aria-hidden>
      <path
        fill={fill}
        d="M8 28c0-6 4-11 10-13 2 5 6 8 12 8s10-3 12-8c6 2 10 7 10 13v2H8v-2Z"
        opacity="0.9"
      />
      <path
        fill={tone === "gold" ? "oklch(0.33 0.062 250)" : "oklch(0.7 0.11 82)"}
        d="M22 22c2-5 5-8 10-8s8 3 10 8c-3 2-6 3-10 3s-7-1-10-3Z"
        opacity="0.85"
      />
    </svg>
  );
}

/** Memorial flame / honour mark. */
export function HonourFlame({ className }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 24 32"
      className={cn("mx-auto", className)}
      aria-hidden
      animate={{ opacity: [0.7, 1, 0.7], y: [0, -1.5, 0] }}
      transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
    >
      <defs>
        <linearGradient id="flame" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="oklch(0.55 0.1 82)" />
          <stop offset="100%" stopColor="oklch(0.82 0.12 85)" />
        </linearGradient>
      </defs>
      <path
        fill="url(#flame)"
        d="M12 2c4 5 8 8 8 14a8 8 0 1 1-16 0c0-4 2-7 5-10 1 3 2 4 3 4 0-3 0-5 0-8Z"
      />
    </motion.svg>
  );
}

/** Floating ambient orbs — very soft, paper-friendly. */
export function AmbientOrbs() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <motion.span
        className="absolute -left-8 top-24 size-40 rounded-full bg-gold/20 blur-3xl"
        animate={{ x: [0, 18, 0], y: [0, 10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        className="absolute -right-10 top-8 size-48 rounded-full bg-primary/10 blur-3xl"
        animate={{ x: [0, -14, 0], y: [0, 16, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
