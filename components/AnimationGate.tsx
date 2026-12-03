"use client";

import { useEffect } from "react";

/**
 * Pauses CSS ambient loops (glows, marquee, pins, float) in any element marked
 * data-anim while it is off screen, so nothing animates where no one can see it.
 */
export function AnimationGate() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-anim]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.target.setAttribute("data-anim", e.isIntersecting ? "on" : "off");
      },
      { rootMargin: "120px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
