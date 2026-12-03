"use client";

import clsx from "clsx";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { ReactNode } from "react";
import { EASE } from "./motion";

/** Tilted glass card with a gentle 6s float loop and slight scroll parallax. */
export function FloatingCard({
  children,
  className,
  rotate = 0,
  depth = 1,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  rotate?: number;
  depth?: number;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, reduce ? 0 : -70 * depth]);

  return (
    <motion.div
      className={clsx("pointer-events-none absolute z-20", className)}
      style={{ y }}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: EASE, delay: 0.6 + delay }}
    >
      <motion.div
        style={{ rotate }}
        animate={reduce ? undefined : { y: [0, -6, 0, 6, 0] }}
        transition={{ duration: 6, ease: "easeInOut", repeat: Infinity, delay }}
        className="glass pointer-events-auto rounded-2xl"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
