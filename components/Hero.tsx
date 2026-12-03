"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, TrendingUp } from "lucide-react";
import { AVG_RATE, OPEN_SHIFTS, hero, type Mode } from "@/lib/data";
import { useMode } from "./ModeProvider";
import { ModeToggle } from "./ModeToggle";
import { BlurWords, EASE } from "./motion";
import { LiveBoard } from "./LiveBoard";
import { FloatingCard } from "./FloatingCard";
import { Container, SectionLabel } from "./ui";

function HeroCopy({ mode, sizer = false }: { mode: Mode; sizer?: boolean }) {
  const c = hero[mode];
  const leadCount = c.lead.split(" ").length;
  const accentCount = c.accent.split(" ").length;
  const Heading = sizer ? "p" : "h1";
  const fadeDelay = sizer ? 0 : (leadCount + accentCount) * 0.06 + 0.15;

  return (
    <div className="flex flex-col items-center">
      <Heading className="h1 mx-auto max-w-[17ch] text-ink md:max-w-[24ch]">
        {sizer ? (
          <>
            <span className={mode === "doctor" ? "block" : ""}>{c.lead} </span>
            <span>{c.accent}</span>
          </>
        ) : (
          <>
            <BlurWords text={c.lead} className={mode === "doctor" ? "block" : ""} />
            {mode === "hospital" && " "}
            <BlurWords text={c.accent} wordClassName="text-gradient pb-[0.06em]" startIndex={leadCount} />
          </>
        )}
      </Heading>
      <FadeIn delay={fadeDelay} off={sizer}>
        <p className="lede mx-auto mt-6 max-w-[600px] [text-wrap:pretty]">{c.sub}</p>
      </FadeIn>
      <FadeIn delay={fadeDelay + 0.08} off={sizer}>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {sizer ? (
            <>
              <span className="btn btn-lg">{c.primary.label} <span className="size-4" /></span>
              <span className="btn btn-lg">{c.secondary.label}</span>
            </>
          ) : (
            <>
              <a href={c.primary.href} className="btn btn-primary btn-lg">
                {c.primary.label}
                <ArrowUpRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
              <a href={c.secondary.href} className="btn btn-glass btn-lg">
                {c.secondary.label}
              </a>
            </>
          )}
        </div>
      </FadeIn>
    </div>
  );
}

function FadeIn({ children, delay, off }: { children: React.ReactNode; delay: number; off?: boolean }) {
  const reduce = useReducedMotion();
  if (off) return <>{children}</>;
  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: reduce ? 0.2 : 0.7, ease: EASE, delay: reduce ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}

export function Hero() {
  const { mode } = useMode();
  const reduce = useReducedMotion();

  return (
    <section aria-label="Introduction" className="relative pb-20 pt-[112px] md:pb-28 md:pt-[148px]">
      <Container className="relative text-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="flex flex-col items-center gap-5"
        >
          <SectionLabel>
            <span className="text-ink">Live</span>
            <span className="text-ink-500">·</span>
            <span>
              <span className="num">{OPEN_SHIFTS.toLocaleString("en-AU")}</span> open shifts
            </span>
          </SectionLabel>
          <ModeToggle id="hero-mode" />
        </motion.div>

        {/* Copy: both variants size the cell so the swap never shifts layout */}
        <div className="mt-8 grid md:mt-10">
          <div aria-hidden="true" className="invisible [grid-area:1/1]">
            <HeroCopy mode="doctor" sizer />
          </div>
          <div aria-hidden="true" className="invisible [grid-area:1/1]">
            <HeroCopy mode="hospital" sizer />
          </div>
          <AnimatePresence initial={false}>
            <motion.div
              key={mode}
              className="[grid-area:1/1]"
              exit={
                reduce
                  ? { opacity: 0, transition: { duration: 0.15 } }
                  : { opacity: 0, filter: "blur(10px)", y: -6, transition: { duration: 0.35, ease: EASE } }
              }
            >
              <HeroCopy mode={mode} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Live board + floating cards */}
        <motion.div
          className="relative mx-auto mt-14 max-w-[1180px] text-left md:mt-16"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.45 }}
        >
          <FloatingCard className="-left-3 -top-9 sm:-left-8 sm:-top-12 xl:-left-16" rotate={-6} depth={1.1}>
            <div className="flex items-center gap-3 px-3.5 py-3 sm:px-4">
              <span className="grid size-8 place-items-center rounded-full bg-brand text-white shadow-[0_6px_16px_rgb(11_111_224/0.35)]">
                <Check className="size-4" strokeWidth={2} aria-hidden="true" />
              </span>
              <div className="leading-tight">
                <p className="text-[14px] font-semibold text-ink">Shift confirmed</p>
                <p className="text-[12px] text-ink-500">[Hospital name] · Sat 19:00</p>
              </div>
            </div>
          </FloatingCard>

          <FloatingCard
            className="-bottom-10 -right-2 sm:-right-8 xl:-right-14"
            rotate={5}
            depth={0.7}
            delay={0.4}
          >
            <div className="px-4 py-3.5 sm:px-5">
              <p className="flex items-center gap-1.5 text-[12px] font-medium text-ink-500">
                <TrendingUp className="size-3.5 text-brand" strokeWidth={1.5} aria-hidden="true" />
                Average posted rate
              </p>
              <p className="mt-1 font-display text-[28px] font-semibold leading-none tracking-[-0.02em] text-ink">
                <span className="num">${AVG_RATE}</span>
                <span className="text-[15px] font-medium text-ink-500">/hr avg</span>
              </p>
              <div className="mt-2.5 flex h-6 items-end gap-[2px]" aria-hidden="true">
                {[40, 55, 48, 62, 58, 72, 66, 80, 76, 92].map((h, i) => (
                  <span
                    key={i}
                    className="w-[7px] rounded-t-[3px] bg-gradient-to-t from-brand/50 to-brand"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </FloatingCard>

          <LiveBoard />
        </motion.div>
      </Container>
    </section>
  );
}
