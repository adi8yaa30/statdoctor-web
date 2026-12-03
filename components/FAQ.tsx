"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { faqs, site } from "@/lib/data";
import { Container, SectionLabel } from "./ui";
import { EASE, Reveal, Stagger, StaggerItem } from "./motion";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <section id="faq" aria-labelledby="faq-title" className="section-y scroll-mt-20 !pt-10 md:!pt-16">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-6">
          <Reveal className="lg:col-span-4">
            <SectionLabel>FAQ</SectionLabel>
            <h2 id="faq-title" className="h2 mt-5">
              Quick answers
            </h2>
            <p className="lede mt-4 max-w-[340px]">
              Something else? Email{" "}
              <a href={`mailto:${site.email}`} className="font-medium text-brand-hover underline decoration-glow underline-offset-4 hover:decoration-brand">
                {site.email}
              </a>
            </p>
          </Reveal>
          <Stagger as="ul" className="space-y-3 lg:col-span-8">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              const btnId = `${base}-b${i}`;
              const panelId = `${base}-p${i}`;
              return (
                <StaggerItem as="li" key={f.q}>
                  <div
                    className={`rounded-[20px] transition-colors duration-200 ${
                      isOpen ? "card" : "bg-white/60 ring-1 ring-line hover:bg-white"
                    }`}
                    style={isOpen ? { ["--gx" as string]: "100%", ["--gy" as string]: "0%" } : undefined}
                  >
                    <h3 className="font-sans text-[16px] font-medium sm:text-[17px]">
                      <button
                        id={btnId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpen(isOpen ? null : i)}
                        className="flex min-h-14 w-full items-center justify-between gap-4 rounded-[20px] px-5 py-4 text-left text-ink sm:px-6"
                      >
                        {f.q}
                        <span
                          className={`grid size-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${
                            isOpen ? "rotate-45 bg-brand text-white" : "bg-tint text-brand-hover"
                          }`}
                        >
                          <Plus className="size-4" strokeWidth={1.5} aria-hidden="true" />
                        </span>
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={btnId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-[60ch] px-5 pb-5 text-[16px] text-ink-700 sm:px-6">{f.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </Container>
    </section>
  );
}
