"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, TrendingUp } from "lucide-react";
import { AVG_RATE, OPEN_SHIFTS, hero, type Mode } from "@/lib/data";
import { useMode } from "./ModeProvider";
import { ModeToggle } from "./ModeToggle";
import { BlurWords, EASE } from "./motion";
import { LiveBoard } from "./LiveBoard";
import { Container, Glow, SectionLabel } from "./ui";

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
    <section data-anim="on" aria-label="Introduction" className="relative pb-16 pt-[112px] md:pb-20 md:pt-[148px]">
      {/* Animated gradient wash behind the hero */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-24 bottom-0 overflow-hidden">
        <Glow color="rgb(124 192 255 / 0.55)" className="left-1/2 top-[-10%] h-[620px] w-[1000px] -translate-x-1/2" variant="a" />
        <Glow color="rgb(168 224 255 / 0.5)" className="-left-[10%] top-[30%] h-[520px] w-[700px]" variant="b" />
        <Glow color="rgb(11 111 224 / 0.16)" className="-right-[8%] top-[18%] h-[560px] w-[640px]" variant="a" />
        <Glow color="rgb(207 230 255 / 0.9)" className="bottom-0 left-[20%] h-[420px] w-[900px]" variant="b" />
      </div>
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
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 -right-2 z-20 sm:-right-8 xl:-right-14"
          >
            <div className="float-loop">
              <div className="glass rotate-[5deg] rounded-2xl px-4 py-3.5 sm:px-5">
                <p className="flex items-center gap-1.5 text-[12px] font-medium text-ink-500">
                  <TrendingUp className="size-3.5 text-brand" strokeWidth={1.5} aria-hidden="true" />
                  Average posted rate
                </p>
                <p className="mt-1 font-display text-[28px] font-semibold leading-none tracking-[-0.02em] text-ink">
                  <span className="num">${AVG_RATE}</span>
                  <span className="text-[15px] font-medium text-ink-500">/hr avg</span>
                </p>
                <div className="mt-2.5 flex h-6 items-end gap-[2px]">
                  {[40, 55, 48, 62, 58, 72, 66, 80, 76, 92].map((h, i) => (
                    <span
                      key={i}
                      className="w-[7px] rounded-t-[3px] bg-gradient-to-t from-brand/50 to-brand"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <LiveBoard />
        </motion.div>
      </Container>
    </section>
  );
}
