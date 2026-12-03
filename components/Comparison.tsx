import { Check, X } from "lucide-react";
import { comparison } from "@/lib/data";
import { Container, SectionLabel } from "./ui";
import { Reveal } from "./motion";

export function Comparison() {
  const last = comparison.length - 1;
  return (
    <section aria-labelledby="cmp-title" className="section-y">
      <Container>
        <Reveal className="mx-auto flex max-w-[640px] flex-col items-center text-center">
          <SectionLabel>Why direct</SectionLabel>
          <h2 id="cmp-title" className="h2 mt-5">
            Agency vs <span className="text-gradient">StatDoctor</span>
          </h2>
          <p className="lede mt-4">Same shifts. No one in the middle.</p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="card mx-auto mt-12 max-w-[920px] p-2 sm:p-3" style={{ ["--gx" as string]: "0%", ["--gy" as string]: "100%" }}>
            <table className="w-full border-separate border-spacing-0 text-left">
              <caption className="sr-only">Comparison of a typical agency and StatDoctor</caption>
              <thead>
                <tr>
                  <th scope="col" className="px-3 pb-4 pt-5 text-[14px] font-medium text-ink-500 sm:px-5">
                    Features
                  </th>
                  <th scope="col" className="w-[22%] px-2 pb-4 pt-5 text-center text-[14px] font-medium text-ink-700 sm:w-[20%]">
                    Agency
                  </th>
                  <th
                    scope="col"
                    className="w-[26%] rounded-t-[18px] bg-brand px-2 pb-4 pt-5 text-center font-display text-[16px] font-semibold text-white sm:w-[22%] sm:text-[18px]"
                  >
                    StatDoctor
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, i) => (
                  <tr key={row.feature}>
                    <th
                      scope="row"
                      className={`px-3 py-4 text-[14px] font-normal text-ink sm:px-5 sm:text-[15px] ${i < last ? "border-b border-line" : ""}`}
                    >
                      {row.feature}
                    </th>
                    <td className={`px-2 py-4 text-center ${i < last ? "border-b border-line" : ""}`}>
                      <span className="inline-grid size-7 place-items-center rounded-full bg-canvas text-ink-500 ring-1 ring-line">
                        <X className="size-3.5" strokeWidth={2} aria-hidden="true" />
                      </span>
                      <span className="sr-only">Not included</span>
                    </td>
                    <td
                      className={`bg-brand px-2 py-4 text-center ${i < last ? "border-b border-white/15" : "rounded-b-[18px]"}`}
                      style={i === last ? { boxShadow: "0 24px 40px -16px rgb(11 111 224 / 0.6)" } : undefined}
                    >
                      <span className="inline-grid size-7 place-items-center rounded-full bg-white text-brand shadow-[0_4px_12px_rgb(4_22_52/0.2)]">
                        <Check className="size-3.5" strokeWidth={2.25} aria-hidden="true" />
                      </span>
                      <span className="sr-only">Included</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
