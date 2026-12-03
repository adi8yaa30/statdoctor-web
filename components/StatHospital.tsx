"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, BarChart3, CalendarPlus, Users } from "lucide-react";
import { dashboard, hospitalFeatures } from "@/lib/data";
import { RollingNumber } from "./RollingNumber";
import { Container, Glow, Illustrative, SectionLabel } from "./ui";
import { Reveal, Stagger, StaggerItem } from "./motion";

const icons = [CalendarPlus, Users, BarChart3];

function useTicker(base: number, spread: number, enabled: boolean, period: number) {
  const [v, setV] = useState(base);
  useEffect(() => {
    if (!enabled) return;
    const t = setInterval(() => {
      setV((cur) => {
        const step = Math.random() < 0.5 ? -1 : 1;
        const next = cur + step;
        return Math.abs(next - base) > spread ? cur - step : next;
      });
    }, period);
    return () => clearInterval(t);
  }, [base, spread, enabled, period]);
  return v;
}

function Dashboard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const live = inView && !reduce;
  const fill = useTicker(dashboard.fillRate, 2, live, 2600);
  const vac = useTicker(dashboard.vacancies, 2, live, 2300);
  const bank = useTicker(dashboard.doctorBank, 3, live, 2900);
  const max = Math.max(...dashboard.weeks.map((w) => w.filled));

  const kpis = [
    { label: "Fill rate", value: `${fill}%` },
    { label: "Open vacancies", value: String(vac) },
    { label: "Doctor bank", value: String(bank) },
  ];

  return (
    <div ref={ref} className="glass-dark rounded-[28px] p-3 sm:p-4">
      <div className="flex items-center justify-between px-2 pb-3 pt-1">
        <p className="flex items-center gap-2 text-[14px] font-medium text-white">
          <span className="size-2 rounded-full bg-ice" aria-hidden="true" />
          StatHospital · This month
        </p>
        <Illustrative dark />
      </div>

      <dl className="grid grid-cols-3 gap-2 sm:gap-3">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-2xl bg-white/[0.06] p-3 ring-1 ring-white/10 sm:p-4">
            <dt className="text-[12px] text-glow sm:text-[13px]">{k.label}</dt>
            <dd className="mt-1.5 text-[24px] font-medium leading-none text-white sm:text-[32px]">
              <RollingNumber value={k.value} />
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-3 grid gap-3 lg:grid-cols-5">
        <figure className="rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10 lg:col-span-3">
          <figcaption className="flex items-baseline justify-between text-[13px]">
            <span className="font-medium text-white">Shifts filled per week</span>
            <span className="text-glow">Last 8 weeks</span>
          </figcaption>
          <div className="relative mt-5 flex h-36 items-end gap-[2px] border-b border-white/20">
            {/* recessive gridlines */}
            {[0.33, 0.66].map((g) => (
              <span key={g} aria-hidden="true" className="absolute inset-x-0 border-t border-dashed border-white/10" style={{ bottom: `${g * 100}%` }} />
            ))}
            {dashboard.weeks.map((w, i) => {
              const last = i === dashboard.weeks.length - 1;
              return (
                <div
                  key={w.label}
                  tabIndex={0}
                  role="img"
                  aria-label={`${w.label}: ${w.filled} shifts filled`}
                  className="group relative flex h-full flex-1 items-end justify-center rounded-t-[4px] outline-none"
                >
                  <span
                    className={`w-[70%] max-w-7 rounded-t-[4px] transition-colors duration-150 ${
                      last ? "bg-brand-light" : "bg-ice/45 group-hover:bg-ice/80 group-focus-visible:bg-ice/80"
                    }`}
                    style={{ height: `${(w.filled / max) * 100}%` }}
                  />
                  <span className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-lg bg-white px-2 py-1 text-[11px] font-medium text-ink opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span className="num">{w.filled}</span> filled
                  </span>
                </div>
              );
            })}
          </div>
          <div className="mt-2 flex gap-[2px] text-[11px] text-glow" aria-hidden="true">
            {dashboard.weeks.map((w) => (
              <span key={w.label} className="num flex-1 text-center">
                {w.label}
              </span>
            ))}
          </div>
        </figure>

        <div className="rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10 lg:col-span-2">
          <p className="text-[13px] font-medium text-white">Upcoming cover</p>
          <ul className="mt-3 space-y-2">
            {dashboard.cover.map((c) => (
              <li key={c.role} className="flex items-center justify-between gap-2 rounded-xl bg-white/[0.05] px-3 py-2.5">
                <div className="min-w-0 leading-tight">
                  <p className="truncate text-[13px] font-medium text-white">{c.role}</p>
                  <p className="text-[11px] text-glow">{c.when}</p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ${
                    c.status === "Covered" ? "bg-ice text-navy" : "bg-white/10 text-ice"
                  }`}
                >
                  {c.status}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 flex items-baseline justify-between border-t border-white/10 pt-3 text-[12px] text-glow">
            Avg posted rate <span className="num text-[15px] font-medium text-ice">$168/hr</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export function StatHospital() {
  return (
    <section id="stathospital" data-anim="on" aria-labelledby="sh-title" className="scroll-mt-20 px-3 md:px-6">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[32px] bg-navy text-white md:rounded-[48px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #123E73 0%, #0C2C55 100%)",
          }}
        />
        <Glow color="rgb(11 111 224 / 0.6)" className="-right-[10%] -top-[25%] h-[720px] w-[900px]" variant="a" />
        <Glow color="rgb(124 192 255 / 0.22)" className="-bottom-[30%] -left-[10%] h-[620px] w-[760px]" variant="b" />
        <Container className="section-y relative">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <Reveal>
                <SectionLabel dark>StatHospital</SectionLabel>
                <h2 id="sh-title" className="h2 mt-5 text-white">
                  Your own doctor bank. Not an agency&rsquo;s.
                </h2>
                <p className="lede mt-5 !text-glow">
                  StatHospital is where health services post shifts, keep the doctors who&rsquo;ve worked for them, and see fill rate and cover at a glance.
                </p>
              </Reveal>
              <Stagger as="ul" className="mt-8 space-y-3">
                {hospitalFeatures.map((f, i) => {
                  const Icon = icons[i];
                  return (
                    <StaggerItem as="li" key={f.title} className="flex gap-4 rounded-2xl bg-white/[0.05] p-4 ring-1 ring-white/10">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand text-white shadow-[0_8px_20px_rgb(11_111_224/0.45)]">
                        <Icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display text-[17px] font-semibold text-white">{f.title}</h3>
                        <p className="mt-0.5 text-[15px] text-glow">{f.body}</p>
                      </div>
                    </StaggerItem>
                  );
                })}
              </Stagger>
              <Reveal className="mt-8 flex flex-wrap gap-3">
                <a href="#book-a-demo" className="btn btn-white btn-lg">
                  Book a demo <ArrowUpRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
                </a>
                <a href="#post-a-shift" className="btn btn-ghost-dark btn-lg">
                  Post a shift
                </a>
              </Reveal>
            </div>
            <Reveal className="lg:col-span-7" delay={0.1}>
              <Dashboard />
            </Reveal>
          </div>
        </Container>
      </div>
    </section>
  );
}
