"use client";

import clsx from "clsx";
import { memo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { australiaPath, MAP_H, MAP_W, project } from "@/lib/geo";
import { mapPins, type Shift } from "@/lib/data";
import { RollingNumber } from "./RollingNumber";
import { EASE } from "./motion";

const pct = (coord: [number, number]) => {
  const [x, y] = project(coord);
  return { left: `${(x / MAP_W) * 100}%`, top: `${(y / MAP_H) * 100}%` };
};

/** Static land layer. Memoised so rate ticks never re-render or repaint it. */
const Land = memo(function Land() {
  return (
    <svg
      viewBox={`0 0 ${MAP_W} ${MAP_H}`}
      className="absolute inset-0 size-full overflow-visible"
      role="img"
      aria-label="Map of Australia with pins where shifts are open"
    >
      <defs>
        <pattern id="au-dots" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="1.45" fill="#7CC0FF" />
        </pattern>
        <clipPath id="au-clip">
          <path d={australiaPath} />
        </clipPath>
        <radialGradient id="au-fill" cx="55%" cy="35%" r="70%">
          <stop offset="0" stopColor="#DCEBFF" />
          <stop offset="1" stopColor="#DCEBFF" stopOpacity="0.2" />
        </radialGradient>
      </defs>
      <path d={australiaPath} fill="url(#au-fill)" />
      <rect width={MAP_W} height={MAP_H} fill="url(#au-dots)" clipPath="url(#au-clip)" />
      <path d={australiaPath} fill="none" stroke="#7CC0FF" strokeOpacity="0.7" strokeWidth="1" strokeLinejoin="round" />
    </svg>
  );
});

/** Pins are HTML so their pulse is a compositor-only transform animation. */
function Pin({ coord, size, ring, delay = 0, strong = false }: { coord: [number, number]; size: number; ring?: boolean; delay?: number; strong?: boolean }) {
  return (
    <span aria-hidden="true" className="absolute -translate-x-1/2 -translate-y-1/2" style={pct(coord)}>
      {ring && (
        <span
          className={clsx("pin-ring absolute inset-0 rounded-full", strong ? "bg-brand/40" : "bg-brand/30")}
          style={{ animationDelay: `${delay}s` }}
        />
      )}
      <span
        className={clsx(
          "relative block rounded-full",
          strong ? "bg-brand ring-2 ring-white shadow-[0_2px_6px_rgb(11_111_224/0.4)]" : "bg-brand/55",
        )}
        style={{ width: size, height: size }}
      />
    </span>
  );
}

export function AustraliaMap({
  shifts,
  rates,
  activeId,
}: {
  shifts: Shift[];
  rates: Record<string, number>;
  activeId: string;
}) {
  const reduce = useReducedMotion();
  const active = shifts.find((s) => s.id === activeId) ?? shifts[0];
  const [ax, ay] = project(active.coord);
  const left = Math.min(78, Math.max(22, (ax / MAP_W) * 100));
  const top = (ay / MAP_H) * 100;

  return (
    <div className="relative mx-auto aspect-[385/350] w-full max-w-[420px]">
      <Land />

      {mapPins.map((p, i) => (
        <Pin key={p.name} coord={p.coord} size={6} ring delay={(i * 0.37) % 2.4} />
      ))}
      {shifts.map((s) => (
        <Pin key={`${s.id}-${s.id === activeId}`} coord={s.coord} size={s.id === activeId ? 13 : 10} ring={s.id === activeId} strong />
      ))}

      {/* Label for the most recently updated shift */}
      <motion.div
        className="pointer-events-none absolute z-10 -translate-x-1/2"
        initial={false}
        animate={{ left: `${left}%`, top: `calc(${top}% - 52px)` }}
        transition={{ duration: reduce ? 0 : 0.7, ease: EASE }}
        aria-hidden="true"
      >
        <div className="glass whitespace-nowrap rounded-xl px-3 py-1.5 text-[12px] leading-tight text-ink-700">
          <span className="font-medium text-ink">
            {active.town}, {active.state}
          </span>
          <span className="mx-1.5 text-ink-500">·</span>
          <span className="font-medium text-brand-hover">
            <RollingNumber value={`$${rates[active.id]}`} />
            /hr
          </span>
        </div>
      </motion.div>
    </div>
  );
}
