import { ImageIcon } from "lucide-react";
import { photos } from "@/lib/data";
import { Container, glowAt } from "./ui";
import { Stagger, StaggerItem } from "./motion";

export function PhotoStrip() {
  return (
    <section aria-label="Photos" className="pb-[72px] md:pb-[112px]">
      <Container>
        <Stagger className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-6">
          {photos.map((p, i) => (
            <StaggerItem key={p.label} className={i % 2 === 1 ? "md:translate-y-10" : ""}>
              <div
                role="img"
                aria-label={p.alt}
                className="card placeholder-hatch flex aspect-[3/4] flex-col items-center justify-center gap-3 overflow-hidden !rounded-[28px] p-4 text-center"
                style={glowAt(i)}
              >
                <span className="grid size-11 place-items-center rounded-full bg-white text-brand ring-1 ring-line shadow-[0_6px_16px_rgb(11_111_224/0.12)]">
                  <ImageIcon className="size-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span className="text-[13px] font-medium text-ink-700 sm:text-[14px]">{p.label}</span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
