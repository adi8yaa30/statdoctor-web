import clsx from "clsx";
import Image from "next/image";
import type { ReactNode } from "react";
import logo from "@/assets/statdoctor-logo.png";
import logoWhite from "@/assets/statdoctor-logo-white.png";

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

export function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <Image
      src={light ? logoWhite : logo}
      alt="StatDoctor"
      priority={!light}
      className={clsx("h-8 w-auto md:h-9", className)}
    />
  );
}

/** Slow-drifting radial glow. Only its transform animates (see .drift-*). */
export function Glow({
  className,
  color,
  variant = "a",
}: {
  className?: string;
  color: string;
  variant?: "a" | "b" | "c";
}) {
  return (
    <div
      aria-hidden="true"
      className={clsx("glow-blob", `drift-${variant}`, className)}
      style={{ background: `radial-gradient(closest-side, ${color}, transparent)` }}
    />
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
