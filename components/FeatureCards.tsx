"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BadgeCheck, Check, CircleCheck, Search, SlidersHorizontal } from "lucide-react";
import { credentials, dashboard, steps, type Mode, type Step } from "@/lib/data";
import { useMode } from "./ModeProvider";
import { ModeToggle } from "./ModeToggle";
import { Container, SectionLabel, glowAt } from "./ui";
import { EASE, Reveal, Stagger, StaggerItem } from "./motion";

const swap = {
  initial: { opacity: 0, filter: "blur(8px)" },
  animate: { opacity: 1, filter: "blur(0px)", transition: { duration: 0.45, ease: EASE } },
  exit: { opacity: 0, filter: "blur(8px)", transition: { duration: 0.25, ease: EASE } },
};

function MiniCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl bg-white/95 shadow-[0_10px_30px_rgb(9_87_179/0.25)] ring-1 ring-white ${className}`}>
      {children}
    </div>
  );
}

function FindPanel({ mode }: { mode: Mode }) {
  if (mode === "hospital") {
    return (
      <MiniCard className="w-[86%] p-3.5">
        <p className="text-[12px] font-semibold text-ink">New shift</p>
        <dl className="mt-2.5 grid grid-cols-2 gap-2 text-[11px]">
          {[
            ["Role", "ED Registrar"],
            ["Date", "Sat 19:00"],
            ["Location", "[Hospital name]"],
            ["Rate", "$182/hr"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-lg bg-canvas px-2.5 py-1.5 ring-1 ring-line">
              <dt className="text-ink-500">{k}</dt>
              <dd className="num truncate font-medium text-ink">{v}</dd>
            </div>
          ))}
        </dl>
        <span className="mt-2.5 flex h-8 items-center justify-center rounded-full bg-brand text-[12px] font-medium text-white">
          Post to 700+ doctors
        </span>
      </MiniCard>
    );
  }
  return (
    <div className="flex w-[86%] flex-col gap-2">
      <MiniCard className="flex items-center gap-2 px-3 py-2 text-[12px] text-ink-500">
        <Search className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
        Emergency · NSW
        <SlidersHorizontal className="ml-auto size-3.5" strokeWidth={1.5} aria-hidden="true" />
      </MiniCard>
      {[
        ["ED Registrar", "Dubbo · Sat night", "$182"],
        ["ED CMO", "Tamworth · Sun day", "$165"],
      ].map(([r, m, rate], i) => (
        <MiniCard key={r} className={`flex items-center gap-2.5 px-3 py-2.5 ${i === 1 ? "opacity-90" : ""}`}>
          <span className="grid size-7 place-items-center rounded-lg bg-tint text-[10px] font-semibold text-brand-hover">ED</span>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[12px] font-medium text-ink">{r}</p>
            <p className="truncate text-[11px] text-ink-500">{m}</p>
          </div>
          <p className="num ml-auto text-[13px] font-medium text-ink">
            {rate}
            <span className="text-[10px] text-ink-500">/hr</span>
          </p>
        </MiniCard>
      ))}
    </div>
  );
}

function VerifyPanel({ mode }: { mode: Mode }) {
  return (
    <MiniCard className="w-[86%] p-3.5">
      <div className="flex items-center gap-2.5">
        <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-gradient-to-b from-tint to-glow text-[11px] font-semibold text-brand-hover">
          Dr
        </span>
        <div className="leading-tight">
          <p className="text-[12px] font-semibold text-ink">[Doctor name]</p>
          <p className="text-[11px] text-ink-500">{mode === "doctor" ? "Your profile" : "Applicant · ED Registrar"}</p>
        </div>
        <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-brand px-2 py-1 text-[10px] font-medium text-white">
          <BadgeCheck className="size-3" strokeWidth={2} aria-hidden="true" /> Verified
        </span>
      </div>
      <ul className="mt-3 space-y-1.5">
        {credentials.map((c) => (
          <li key={c} className="flex items-center gap-2 text-[11px] text-ink-700">
            <CircleCheck className="size-3.5 text-brand" strokeWidth={1.5} aria-hidden="true" />
            {c}
          </li>
        ))}
      </ul>
    </MiniCard>
  );
}

function DeployPanel({ mode }: { mode: Mode }) {
  if (mode === "hospital") {
    const max = Math.max(...dashboard.weeks.map((w) => w.filled));
    return (
      <MiniCard className="w-[86%] p-3.5">
        <div className="flex items-baseline justify-between">
          <p className="text-[12px] font-semibold text-ink">Fill rate</p>
          <span className="text-[10px] text-ink-500">[illustrative]</span>
        </div>
        <p className="num mt-0.5 text-[22px] font-medium leading-none text-ink">{dashboard.fillRate}%</p>
        <div className="mt-3 flex h-16 items-end gap-[2px] border-b border-line" aria-hidden="true">
          {dashboard.weeks.map((w, i) => (
            <span
              key={w.label}
              className={`flex-1 rounded-t-[4px] ${i === dashboard.weeks.length - 1 ? "bg-brand" : "bg-brand-light"}`}
              style={{ height: `${(w.filled / max) * 100}%` }}
            />
          ))}
        </div>
        <p className="mt-1.5 text-[10px] text-ink-500">Shifts filled per week</p>
      </MiniCard>
    );
  }
  return (
    <MiniCard className="w-[86%] p-3.5">
      <div className="flex items-center gap-2">
        <span className="grid size-7 place-items-center rounded-full bg-brand text-white">
          <Check className="size-3.5" strokeWidth={2} aria-hidden="true" />
        </span>
        <div className="leading-tight">
          <p className="text-[12px] font-semibold text-ink">Shift confirmed</p>
          <p className="text-[11px] text-ink-500">[Hospital name] · Sat 19:00</p>
        </div>
      </div>
      <ol className="mt-3 grid grid-cols-3 gap-1 text-[10px]">
        {["Applied", "Confirmed", "Worked"].map((s, i) => (
          <li key={s} className="flex flex-col gap-1">
            <span className={`h-1 rounded-full ${i < 2 ? "bg-brand" : "bg-glow"}`} />
            <span className={i < 2 ? "font-medium text-ink" : "text-ink-500"}>{s}</span>
          </li>
        ))}
      </ol>
      <div className="mt-3 flex items-center justify-between rounded-lg bg-canvas px-2.5 py-2 text-[11px] ring-1 ring-line">
        <span className="text-ink-500">Commission</span>
        <span className="num font-medium text-ink">$0</span>
      </div>
    </MiniCard>
  );
}

const panels: Record<Step["key"], (p: { mode: Mode }) => React.JSX.Element> = {
  find: FindPanel,
  verify: VerifyPanel,
  deploy: DeployPanel,
};

export function FeatureCards() {
  const { mode } = useMode();
  return (
    <section id="how-it-works" data-anim="on" aria-labelledby="hiw-title" className="section-y scroll-mt-20 pt-0 md:pt-0">
      <Container>
        <Reveal className="mx-auto flex max-w-[640px] flex-col items-center text-center">
          <SectionLabel>How it works</SectionLabel>
          <h2 id="hiw-title" className="h2 mt-5">
            Find. Verify. Deploy.
          </h2>
          <p className="lede mt-4">
            {mode === "doctor"
              ? "From open shift to confirmed booking, without an agency."
              : "From open vacancy to covered roster, without an agency."}
          </p>
          <ModeToggle id="hiw-mode" className="mt-7" />
        </Reveal>

        <Stagger as="ol" className="mt-12 grid gap-5 md:mt-14 md:grid-cols-3 md:gap-6">
          {steps[mode].map((s, i) => {
            const Panel = panels[s.key];
            return (
              <StaggerItem as="li" key={s.key} className="card flex flex-col p-2.5" style={glowAt(i)}>
                <div className="ui-panel sheen grid aspect-[4/3.1] place-items-center" style={{ ["--sheen-delay" as string]: `${i * 1.2}s` }}>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div key={mode} {...swap} className="relative z-10 flex w-full justify-center">
                      <Panel mode={mode} />
                    </motion.div>
                  </AnimatePresence>
                </div>
                <div className="px-3.5 pb-4 pt-5 sm:px-4">
                  <p className="num text-[13px] font-medium text-brand-hover">0{i + 1}</p>
                  <h3 className="mt-1 font-display text-[24px] font-semibold tracking-[-0.02em]">{s.title}</h3>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.p key={mode} {...swap} className="mt-2 text-[16px] leading-[1.55] text-ink-700">
                      {s.body}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}
