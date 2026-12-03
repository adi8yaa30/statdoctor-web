"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import { Building2, Stethoscope } from "lucide-react";
import { useMode } from "./ModeProvider";
import type { Mode } from "@/lib/data";

const options: { value: Mode; label: string; Icon: typeof Stethoscope }[] = [
  { value: "doctor", label: "I'm a doctor", Icon: Stethoscope },
  { value: "hospital", label: "I hire doctors", Icon: Building2 },
];

export function ModeToggle({ id, className }: { id: string; className?: string }) {
  const { mode, setMode } = useMode();
  return (
    <div
      role="radiogroup"
      aria-label="Show StatDoctor for"
      className={clsx("glass inline-flex rounded-full p-1", className)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const next = mode === "doctor" ? "hospital" : "doctor";
          setMode(next);
          (document.getElementById(`${id}-${next}`) as HTMLButtonElement | null)?.focus();
        }
      }}
    >
      {options.map(({ value, label, Icon }) => {
        const active = mode === value;
        return (
          <button
            key={value}
            id={`${id}-${value}`}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            onClick={() => setMode(value)}
            className={clsx(
              "relative inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-[15px] font-medium transition-colors duration-150 sm:px-5",
              active ? "text-white" : "text-ink-700 hover:text-ink",
            )}
          >
            {active && (
              <motion.span
                layoutId={`${id}-pill`}
                className="absolute inset-0 rounded-full bg-brand shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_8px_20px_rgb(11_111_224/0.35)]"
                transition={{ type: "spring", stiffness: 420, damping: 36 }}
              />
            )}
            <Icon className="relative size-4" strokeWidth={1.5} aria-hidden="true" />
            <span className="relative">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
