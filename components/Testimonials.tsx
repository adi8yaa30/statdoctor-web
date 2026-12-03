import { Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { Container, SectionLabel, glowAt } from "./ui";
import { Reveal } from "./motion";

function Card({ t, i }: { t: (typeof testimonials)[number]; i: number }) {
  return (
    <div className="card flex h-full w-[300px] flex-col p-6 sm:w-[380px] md:p-7" style={glowAt(i)}>
      <Quote className="size-7 text-brand" strokeWidth={1.5} aria-hidden="true" />
      <blockquote className="mt-5 flex-1 font-display text-[19px] font-medium leading-[1.35] tracking-[-0.01em] text-ink sm:text-[20px]">
        {t.quote}
      </blockquote>
      <div className="mt-8 flex items-center gap-3 border-t border-line pt-5">
        <span aria-hidden="true" className="placeholder-hatch size-11 rounded-full bg-tint ring-1 ring-line" />
        <div className="leading-tight">
          <p className="text-[15px] font-medium text-ink">{t.name}</p>
          <p className="text-[13px] text-ink-500">{t.role}</p>
        </div>
      </div>
    </div>
  );
}

/**
 * Continuous right-to-left marquee. The list is rendered twice and the track
 * slides by exactly half its width, so the loop is seamless. Pauses on hover
 * and keyboard focus; with reduced motion it becomes a plain scrollable row.
 */
export function Testimonials() {
  return (
    <section data-anim="on" aria-labelledby="t-title" className="section-y pt-0 md:pt-6">
      <Container>
        <Reveal className="flex flex-col items-center text-center">
          <SectionLabel>Testimonials</SectionLabel>
          <h2 id="t-title" className="h2 mt-5">
            In their words
          </h2>
        </Reveal>
      </Container>

      <div className="marquee mt-12 overflow-hidden motion-reduce:overflow-x-auto">
        <div className="marquee-track flex w-max py-4">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1 ? true : undefined}
              aria-label={copy === 0 ? "Testimonials" : undefined}
              className="flex"
            >
              {testimonials.map((t, i) => (
                <li key={t.id} className="pr-5">
                  <Card t={t} i={i} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
