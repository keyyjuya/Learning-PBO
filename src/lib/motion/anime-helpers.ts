"use client";

import { animate, stagger } from "animejs";

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function revealStagger(targets: string | Element | NodeListOf<Element>, delayStep = 45) {
  if (prefersReducedMotion()) return;
  try {
    animate(targets, {
      opacity: [0, 1],
      translateY: [10, 0],
      duration: 360,
      delay: stagger(delayStep),
      ease: "outQuad",
    });
  } catch {
    // Graceful no-op if DOM element isn't mounted
  }
}

export function pulseFeedback(target: Element | null, isSuccess: boolean) {
  if (!target || prefersReducedMotion()) return;
  try {
    animate(target, {
      scale: isSuccess ? [0.99, 1] : [1, 1],
      translateX: isSuccess ? [0, 0] : [-4, 4, -2, 2, 0],
      duration: isSuccess ? 260 : 320,
      ease: "outQuad",
    });
  } catch {
    // Graceful no-op
  }
}
