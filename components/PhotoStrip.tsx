import Image from "next/image";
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
              {p.src ? (
                <figure className="card relative aspect-[3/4] overflow-hidden !rounded-[28px] p-1.5" style={glowAt(i)}>
                  <div className="relative size-full overflow-hidden rounded-[22px]">
                    <Image
                      src={p.src}
                      alt={p.alt}
                      fill
                      sizes="(min-width: 768px) 25vw, 50vw"
                      placeholder="blur"
                      className="object-cover"
                      style={{ objectPosition: p.position ?? "50% 50%" }}
                    />
                    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0E1726]/60 to-transparent" />
                    {p.caption && (
                      <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1.5 text-[12px] font-medium text-ink shadow-[0_6px_16px_rgb(14_23_38/0.15)] sm:bottom-4 sm:left-4 sm:text-[13px]">
                        {p.caption}
                      </figcaption>
                    )}
                  </div>
                </figure>
              ) : (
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
              )}
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
