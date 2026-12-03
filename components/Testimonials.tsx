"use client";

import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { Container, SectionLabel, glowAt } from "./ui";
import { Reveal } from "./motion";

export function Testimonials() {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const card = el.querySelector("li");
      if (!card) return;
      const w = (card as HTMLElement).offsetWidth + 20;
      setIndex(Math.min(testimonials.length - 1, Math.round(el.scrollLeft / w)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const card = el.children[i] as HTMLElement | undefined;
    if (card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: "smooth" });
  };

  return (
    <section aria-labelledby="t-title" className="section-y pt-0 md:pt-6">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionLabel>Testimonials</SectionLabel>
            <h2 id="t-title" className="h2 mt-5 max-w-[14ch]">
              In their words
            </h2>
          </Reveal>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() => go(Math.max(0, index - 1))}
              disabled={index === 0}
              className="btn btn-glass !size-11 !px-0 disabled:opacity-40"
            >
              <ChevronLeft className="size-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => go(Math.min(testimonials.length - 1, index + 1))}
              disabled={index === testimonials.length - 1}
              className="btn btn-glass !size-11 !px-0 disabled:opacity-40"
            >
              <ChevronRight className="size-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </Container>

      <ul
        ref={track}
        aria-label="Testimonials"
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-6 pb-6 [scroll-padding-inline:24px] md:px-10 md:[scroll-padding-inline:40px] lg:px-[max(80px,calc((100vw_-_1280px)/2))] lg:[scroll-padding-inline:max(80px,calc((100vw_-_1280px)/2))]"
      >
        {testimonials.map((t, i) => (
          <li
            key={t.id}
            className="card flex w-[84vw] max-w-[420px] shrink-0 snap-start flex-col p-6 sm:w-[380px] md:p-7"
            style={glowAt(i)}
          >
            <Quote className="size-7 text-brand" strokeWidth={1.5} aria-hidden="true" />
            <blockquote className="mt-5 flex-1 font-display text-[20px] font-medium leading-[1.35] tracking-[-0.01em] text-ink">
              {t.quote}
            </blockquote>
            <div className="mt-8 flex items-center gap-3 border-t border-line pt-5">
              <span aria-hidden="true" className="placeholder-hatch size-11 rounded-full bg-tint ring-1 ring-line" />
              <div className="leading-tight">
                <p className="text-[15px] font-medium text-ink">{t.name}</p>
                <p className="text-[13px] text-ink-500">{t.role}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-2 flex justify-center gap-1.5" aria-hidden="true">
        {testimonials.map((t, i) => (
          <span
            key={t.id}
            className={clsx(
              "h-1.5 rounded-full transition-all duration-300",
              i === index ? "w-6 bg-brand" : "w-1.5 bg-glow",
            )}
          />
        ))}
      </div>
    </section>
  );
}
