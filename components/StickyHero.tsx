"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * Keeps the hero pinned once its bottom reaches the viewport bottom, so the
 * next section slides up over it. While covered, the hero scales to 0.96 and dims.
 */
export function StickyHero({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [m, setM] = useState({ h: 1000, vh: 800 });

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setM({ h: el.offsetHeight, vh: window.innerHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollY } = useScroll();
  const start = Math.max(0, m.h - m.vh);
  const progress = useTransform(scrollY, [start, start + m.vh], [0, 1], { clamp: true });
  const scale = useTransform(progress, [0, 1], [1, reduce ? 1 : 0.96]);
  const dim = useTransform(progress, [0, 1], [0, 0.22]);

  return (
    <div ref={ref} className="sticky z-0" style={{ top: Math.min(0, m.vh - m.h) }}>
      <motion.div style={{ scale, transformOrigin: "50% 100%" }}>{children}</motion.div>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#0E1726]"
        style={{ opacity: dim }}
      />
    </div>
  );
}
