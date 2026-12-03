"use client";

import { motion, useReducedMotion } from "framer-motion";
import { australiaPath, MAP_H, MAP_W, project } from "@/lib/geo";
import { mapPins, type Shift } from "@/lib/data";
import { RollingNumber } from "./RollingNumber";
import { EASE } from "./motion";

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
        <path
          d={australiaPath}
          fill="none"
          stroke="#7CC0FF"
          strokeOpacity="0.7"
          strokeWidth="1"
          strokeLinejoin="round"
        />

        {mapPins.map((p, i) => {
          const [x, y] = project(p.coord);
          return (
            <g key={p.name}>
              <circle
                cx={x}
                cy={y}
                r="2.6"
                fill="#0B6FE0"
                fillOpacity="0.35"
                className="pin-ring"
                style={{ animationDelay: `${(i * 0.37) % 2.4}s` }}
              />
              <circle cx={x} cy={y} r="2.6" fill="#0B6FE0" fillOpacity="0.55" />
            </g>
          );
        })}

        {shifts.map((s) => {
          const [x, y] = project(s.coord);
          const isActive = s.id === activeId;
          return (
            <g key={s.id}>
              {isActive && (
                <circle
                  key={`ring-${activeId}`}
                  cx={x}
                  cy={y}
                  r="5"
                  fill="#0B6FE0"
                  fillOpacity="0.3"
                  className="pin-ring"
                />
              )}
              <circle
                cx={x}
                cy={y}
                r={isActive ? 6 : 4.5}
                fill="#0B6FE0"
                stroke="#fff"
                strokeWidth="2"
                style={{ transition: "r 300ms ease" }}
              />
            </g>
          );
        })}
      </svg>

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
