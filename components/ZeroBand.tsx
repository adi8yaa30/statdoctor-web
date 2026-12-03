import { Minus, Equal } from "lucide-react";
import { AVG_RATE } from "@/lib/data";
import { Container, SectionLabel } from "./ui";
import { Reveal } from "./motion";

export function ZeroBand() {
  return (
    <section aria-labelledby="zero-title" className="section-y">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          <Reveal className="lg:col-span-6">
            <p
              aria-hidden="true"
              className="text-gradient select-none font-display text-[150px] font-semibold leading-[0.8] tracking-[-0.06em] sm:text-[200px] lg:text-[240px]"
            >
              <span className="num" style={{ fontFamily: "var(--font-display)" }}>0%</span>
            </p>
          </Reveal>
          <div className="lg:col-span-6">
            <Reveal>
              <SectionLabel>No agency margin</SectionLabel>
              <h2 id="zero-title" className="h2 mt-5">
                <span className="sr-only">0% </span>Commission. On every shift.
              </h2>
              <p className="lede mt-5 max-w-[500px]">
                Agencies sit between the hospital and the doctor. StatDoctor doesn&rsquo;t. The rate a hospital posts is the rate you&rsquo;re paid.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <div
                className="card mt-8 grid max-w-[520px] grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2 p-4 sm:gap-3 sm:p-5"
                style={{ ["--gx" as string]: "100%", ["--gy" as string]: "0%" }}
              >
                <div>
                  <p className="text-[12px] text-ink-500">Posted rate</p>
                  <p className="num mt-1 text-[20px] font-medium text-ink sm:text-[22px]">${AVG_RATE}<span className="text-[13px] text-ink-500">/hr</span></p>
                </div>
                <Minus className="size-4 text-ink-500" strokeWidth={1.5} aria-label="minus" />
                <div>
                  <p className="text-[12px] text-ink-500">Commission</p>
                  <p className="num mt-1 text-[20px] font-medium text-ink sm:text-[22px]">$0</p>
                </div>
                <Equal className="size-4 text-ink-500" strokeWidth={1.5} aria-label="equals" />
                <div className="rounded-2xl bg-brand px-3 py-2 text-white shadow-[0_10px_24px_rgb(11_111_224/0.3)]">
                  <p className="text-[12px] text-white">You&rsquo;re paid</p>
                  <p className="num mt-0.5 text-[20px] font-medium sm:text-[22px]">${AVG_RATE}<span className="text-[13px]">/hr</span></p>
                </div>
              </div>
              <p className="mt-3 text-[13px] text-ink-500">Based on the ${AVG_RATE}/hr average posted rate.</p>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
