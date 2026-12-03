import clsx from "clsx";
import type { ReactNode } from "react";

export function SectionLabel({
  children,
  dark = false,
  className,
}: {
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[13px] font-medium leading-none",
        dark
          ? "bg-white/10 text-white ring-1 ring-white/15"
          : "bg-white text-ink ring-1 ring-line shadow-[0_4px_14px_rgb(14_23_38/0.05)]",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={clsx("size-1.5 rounded-full", dark ? "bg-ice" : "bg-brand")}
      />
      {children}
    </span>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
        <defs>
          <linearGradient id={light ? "lg-l" : "lg-d"} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={light ? "#ffffff" : "#4a9ff5"} />
            <stop offset="1" stopColor={light ? "#dcebff" : "#0b6fe0"} />
          </linearGradient>
        </defs>
        <rect width="28" height="28" rx="8" fill={`url(#${light ? "lg-l" : "lg-d"})`} />
        <path
          d="M5.5 15h4l2-5 3.5 9 2.2-5.5h5.3"
          fill="none"
          stroke={light ? "#0b6fe0" : "#fff"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={clsx(
          "font-display text-[19px] tracking-[-0.02em]",
          light ? "text-white" : "text-ink",
        )}
      >
        <span className="font-medium">Stat</span>
        <span className="font-bold">Doctor</span>
      </span>
    </span>
  );
}

/** Small inline marker for illustrative UI numbers. */
export function Illustrative({ dark = false }: { dark?: boolean }) {
  return (
    <span
      className={clsx(
        "rounded-full px-2 py-0.5 text-[11px] font-medium leading-4",
        dark ? "bg-white/10 text-ice" : "bg-tint text-brand-hover",
      )}
    >
      [illustrative]
    </span>
  );
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={clsx("mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-20", className)}>
      {children}
    </div>
  );
}

/** Per-card glow positions so a row of cards feels lit, not cloned. */
const GLOWS = [
  ["0%", "0%"],
  ["100%", "100%"],
  ["100%", "0%"],
  ["0%", "100%"],
  ["50%", "0%"],
];
export function glowAt(i: number): React.CSSProperties {
  const [gx, gy] = GLOWS[i % GLOWS.length];
  return { ["--gx" as string]: gx, ["--gy" as string]: gy };
}
