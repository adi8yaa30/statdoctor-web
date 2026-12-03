import { Mail } from "lucide-react";
import { footerLinks, site } from "@/lib/data";
import { Container, Glow, Logo } from "./ui";

export function Footer() {
  return (
    <footer
      data-anim="on"
      className="relative overflow-hidden rounded-t-[32px] text-white md:rounded-t-[48px]"
      style={{
        background:
          "linear-gradient(180deg, #0B6FE0 0%, #0A63CB 60%, #0957B3 100%)",
      }}
    >
      <Glow color="rgb(124 192 255 / 0.45)" className="-top-[30%] left-[0%] h-[600px] w-[900px]" variant="a" />
      <Glow color="rgb(9 87 179 / 0.7)" className="-bottom-[20%] -right-[10%] h-[600px] w-[800px]" variant="b" />
      {/* Giant faded wordmark */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[-0.18em] select-none text-center font-display text-[19vw] font-bold leading-none tracking-[-0.05em] text-transparent"
        style={{
          backgroundImage: "linear-gradient(180deg, rgb(255 255 255 / 0.22), rgb(255 255 255 / 0.02) 85%)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
        }}
      >
        StatDoctor
      </p>

      <Container className="relative pb-[17vw] pt-16 md:pb-[13vw] md:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo light className="h-8 md:h-9" />
            <p className="mt-5 max-w-[34ch] font-display text-[22px] font-medium leading-[1.25] tracking-[-0.015em]">
              {site.tagline}
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-[15px] font-medium text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
            >
              <Mail className="size-4" strokeWidth={1.5} aria-hidden="true" />
              {site.email}
            </a>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {footerLinks.map((col) => (
              <div key={col.title}>
                <h2 className="font-sans text-[13px] font-semibold uppercase tracking-[0.08em] text-white">{col.title}</h2>
                <ul className="mt-4 space-y-1">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="inline-flex min-h-9 items-center text-[15px] text-white hover:underline hover:underline-offset-4">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-14 flex flex-col gap-2 border-t border-white/25 pt-6 text-[13px] text-white sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} StatDoctor · ABN {site.abn}</p>
          <p>Australia&rsquo;s first locum doctor marketplace</p>
        </div>
      </Container>
    </footer>
  );
}
