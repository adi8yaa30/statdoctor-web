"use client";

import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { OPEN_SHIFTS, shifts } from "@/lib/data";
import { RollingNumber } from "./RollingNumber";
import { AustraliaMap } from "./AustraliaMap";
import { Illustrative } from "./ui";

const FILTERS = ["All", "ED", "GP", "Anaes", "ICU"] as const;

export function LiveBoard() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.2 });
  const [rates, setRates] = useState<Record<string, number>>(() =>
    Object.fromEntries(shifts.map((s) => [s.id, s.rate])),
  );
  const [activeId, setActiveId] = useState(shifts[0].id);
  const [flashId, setFlashId] = useState<string | null>(null);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  // Every 2–3s, nudge one listing's rate and highlight it on the map.
  useEffect(() => {
    if (reduce || !inView) return;
    let t: ReturnType<typeof setTimeout>;
    let last = 0;
    const tick = () => {
      let idx = Math.floor(Math.random() * shifts.length);
      if (idx === last) idx = (idx + 1) % shifts.length;
      last = idx;
      const s = shifts[idx];
      setRates((r) => {
        const step = (Math.random() < 0.5 ? -1 : 1) * (2 + Math.floor(Math.random() * 7));
        let next = r[s.id] + step;
        if (next > s.max || next < s.min) next = r[s.id] - step;
        return { ...r, [s.id]: next };
      });
      setActiveId(s.id);
      setFlashId(s.id);
      t = setTimeout(tick, 2000 + Math.random() * 1000);
    };
    t = setTimeout(tick, 1600);
    return () => clearTimeout(t);
  }, [reduce, inView]);

  useEffect(() => {
    if (!flashId) return;
    const t = setTimeout(() => setFlashId(null), 1200);
    return () => clearTimeout(t);
  }, [flashId]);

  const visible = shifts.filter((s) => filter === "All" || s.specialty === filter);

  return (
    <div
      ref={ref}
      id="shift-board"
      className="glass relative grid scroll-mt-28 gap-3 rounded-[28px] p-2.5 sm:p-3 lg:grid-cols-12"
    >
      {/* Board */}
      <div className="card overflow-hidden !rounded-[20px] lg:col-span-8" style={{ ["--gx" as string]: "0%", ["--gy" as string]: "0%" }}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3.5 sm:px-5">
          <div className="flex items-center gap-2.5">
            <span className="live-dot size-2 rounded-full bg-brand" aria-hidden="true" />
            <h2 className="font-display text-[16px] font-semibold tracking-[-0.01em]">Live shift board</h2>
            <Illustrative />
          </div>
          <div className="flex gap-1" role="group" aria-label="Filter by specialty">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={clsx(
                  "min-h-8 rounded-full px-3 text-[13px] font-medium transition-colors duration-150",
                  filter === f ? "bg-ink text-white" : "text-ink-500 hover:bg-tint hover:text-ink",
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <ul className="divide-y divide-line" aria-live="off">
          {visible.map((s) => (
            <li
              key={s.id}
              className={clsx(
                "group grid grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-1 px-4 py-3 transition-colors duration-700 sm:px-5 md:grid-cols-[auto_1.4fr_1fr_1fr_auto]",
                flashId === s.id ? "bg-tint/70" : "bg-transparent",
              )}
            >
              <span
                aria-hidden="true"
                className="grid size-10 place-items-center rounded-xl bg-gradient-to-b from-white to-tint text-[12px] font-semibold text-brand-hover ring-1 ring-line"
              >
                {s.specialty}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[15px] font-medium leading-tight text-ink">{s.role}</p>
                <p className="truncate text-[13px] leading-tight text-ink-500">
                  {s.hospital}
                  <span className="md:hidden"> · {s.state}</span>
                </p>
              </div>
              <p className="hidden items-center gap-1.5 text-[13px] text-ink-700 md:flex">
                <MapPin className="size-3.5 text-ink-500" strokeWidth={1.5} aria-hidden="true" />
                {s.town}
                <span className="rounded-md bg-canvas px-1.5 py-0.5 text-[11px] font-semibold text-ink-700 ring-1 ring-line">
                  {s.state}
                </span>
              </p>
              <p className="hidden items-center gap-1.5 text-[13px] text-ink-700 md:flex">
                <Clock className="size-3.5 text-ink-500" strokeWidth={1.5} aria-hidden="true" />
                <span className="num">{s.when}</span>
              </p>
              <div className="flex items-center gap-3 justify-self-end">
                <p className="text-right leading-none">
                  <RollingNumber
                    value={`$${rates[s.id]}`}
                    className="text-[18px] font-medium text-ink"
                    label={`$${rates[s.id]} per hour`}
                  />
                  <span className="text-[13px] text-ink-500">/hr</span>
                </p>
                <a
                  href="#get-the-app"
                  aria-label={`Apply for ${s.role}, ${s.town}`}
                  className="hidden size-9 place-items-center rounded-full bg-tint text-brand-hover transition-colors duration-150 hover:bg-brand hover:text-white sm:grid"
                >
                  <ArrowUpRight className="size-4" strokeWidth={1.5} />
                </a>
              </div>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3 text-[13px] sm:px-5">
          <p className="text-ink-500">
            <span className="hidden sm:inline">Showing {visible.length} of </span> <span className="num font-medium text-ink">{OPEN_SHIFTS.toLocaleString("en-AU")}</span> open shifts
          </p>
          <a href="#get-the-app" className="inline-flex min-h-8 shrink-0 items-center gap-1 whitespace-nowrap font-medium text-brand-hover hover:text-brand">
            Browse all <ArrowUpRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Map */}
      <div
        className="card flex flex-col !rounded-[20px] p-4 sm:p-5 lg:col-span-4"
        style={{ ["--gx" as string]: "100%", ["--gy" as string]: "100%" }}
      >
        <div className="flex items-center justify-between">
          <h3 className="font-display text-[16px] font-semibold tracking-[-0.01em]">Shifts across Australia</h3>
          <span className="text-[12px] text-ink-500">Updated live</span>
        </div>
        <div className="flex flex-1 items-center pb-2 pt-12">
          <AustraliaMap shifts={shifts} rates={rates} activeId={activeId} />
        </div>
        <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 border-t border-line pt-3 text-[12px] text-ink-500">
          <li className="flex items-center gap-1.5">
            <span aria-hidden="true" className="size-2.5 rounded-full bg-brand ring-2 ring-white" />
            On this board
          </li>
          <li className="flex items-center gap-1.5">
            <span aria-hidden="true" className="size-2 rounded-full bg-brand/55" />
            More open shifts
          </li>
        </ul>
      </div>
    </div>
  );
}
