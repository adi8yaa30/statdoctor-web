"use client";

import clsx from "clsx";

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

/**
 * Renders a formatted string where every digit is a vertical column that
 * slides to its value. Tabular figures keep widths fixed, so nothing shifts.
 * Keys are assigned from the right so place values stay stable.
 */
export function RollingNumber({
  value,
  className,
  stagger = 0,
  duration,
  label,
}: {
  value: string;
  className?: string;
  /** ms between digit transitions, right-to-left */
  stagger?: number;
  /** ms; defaults to the CSS value (900ms) */
  duration?: number;
  /** Accessible text; defaults to the value */
  label?: string;
}) {
  const chars = value.split("");
  return (
    <span className={clsx("num inline-flex items-baseline", className)}>
      <span className="sr-only">{label ?? value}</span>
      <span aria-hidden="true" className="inline-flex">
        {chars.map((ch, i) => {
          const place = chars.length - i;
          if (!/\d/.test(ch)) {
            return (
              <span key={`c${place}`} className="roll">
                {ch}
              </span>
            );
          }
          const d = Number(ch);
          return (
            <span key={`d${place}`} className="roll">
              <span
                className="roll-col"
                style={{
                  transform: `translateY(${-d * 1.1}em)`,
                  transitionDelay: `${(place - 1) * stagger}ms`,
                  ...(duration ? { transitionDuration: `${duration}ms` } : {}),
                }}
              >
                {DIGITS.map((n) => (
                  <span key={n}>{n}</span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
