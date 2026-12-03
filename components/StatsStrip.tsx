"use client";

import { useInView } from "framer-motion";
import { useRef } from "react";
import { stats } from "@/lib/data";
import { RollingNumber } from "./RollingNumber";
import { Container } from "./ui";
import { Reveal } from "./motion";

function format(n: number) {
  return n.toLocaleString("en-AU");
}

export function StatsStrip() {
  const ref = useRef<HTMLDListElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <section aria-label="StatDoctor in numbers" className="pt-10 md:pt-14">
      <Container>
        <Reveal>
          <dl
            ref={ref}
            className="card grid grid-cols-2 gap-px overflow-hidden !rounded-[28px] md:grid-cols-5"
            style={{ ["--gx" as string]: "50%", ["--gy" as string]: "0%" }}
          >
            {stats.map((s, i) => {
              const final = format(s.value);
              const zeros = final.replace(/\d/g, "0");
              return (
                <div
                  key={s.label}
                  className={`flex flex-col items-center justify-center gap-1.5 px-4 py-7 text-center md:py-9 ${
                    i === stats.length - 1 ? "col-span-2 md:col-span-1" : ""
                  } ${i > 0 ? "md:border-l md:border-line" : ""} ${i < 4 ? "border-b border-line md:border-b-0" : ""} ${
                    i % 2 === 0 && i < 4 ? "border-r border-line md:border-r-0" : ""
                  }`}
                >
                  <dt className="order-2 text-[14px] text-ink-500">{s.label}</dt>
                  <dd className="order-1 text-[34px] font-medium leading-none tracking-[-0.02em] text-ink md:text-[40px]">
                    <RollingNumber
                      value={`${s.prefix}${inView ? final : zeros}${s.suffix}`}
                      label={`${s.prefix}${final}${s.suffix}`}
                      duration={1600}
                      stagger={70}
                    />
                  </dd>
                </div>
              );
            })}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
