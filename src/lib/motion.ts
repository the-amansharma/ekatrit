import type { Transition, Variants } from "motion/react";

/** Snappy tab / toggle. */
export const motionSnap: Transition = { type: "spring", stiffness: 520, damping: 38, mass: 0.65 };

/** Editorial card rise. */
export const motionUi: Transition = { duration: 0.48, ease: [0.22, 1, 0.36, 1] };

/** Soft ambient. */
export const motionGentle: Transition = { duration: 0.7, ease: [0.22, 1, 0.36, 1] };

/** Press feedback. */
export const motionPress: Transition = { type: "spring", stiffness: 640, damping: 28, mass: 0.55 };

export const stagger = { delayChildren: 0.1, staggerChildren: 0.08 };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: motionUi },
};

export const fadeScale: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  show: { opacity: 1, scale: 1, transition: motionUi },
};

export const slideIn: Variants = {
  hidden: { opacity: 0, x: 16 },
  show: { opacity: 1, x: 0, transition: motionUi },
};

export const dockIn: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.94 },
  show: { opacity: 1, y: 0, scale: 1, transition: { ...motionSnap, delay: 0.15 } },
};
