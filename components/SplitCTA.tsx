import { Apple, ArrowUpRight, Play } from "lucide-react";
import { Container } from "./ui";
import { Stagger, StaggerItem } from "./motion";

function StoreBadge({ store }: { store: "apple" | "google" }) {
  const apple = store === "apple";
  const Icon = apple ? Apple : Play;
  return (
    <a
      href="#get-the-app"
      aria-label={apple ? "Download StatDoctor on the App Store" : "Get StatDoctor on Google Play"}
      className="inline-flex min-h-[52px] items-center gap-3 rounded-2xl bg-ink px-4 text-white shadow-[0_10px_24px_rgb(4_22_52/0.3)] ring-1 ring-white/15 transition-shadow duration-150 hover:shadow-[0_12px_32px_rgb(4_22_52/0.45),0_0_0_6px_rgb(255_255_255/0.14)]"
    >
      <Icon className="size-6" strokeWidth={1.5} aria-hidden="true" />
      <span className="leading-tight">
        <span className="block text-[11px] text-white/90">{apple ? "Download on the" : "Get it on"}</span>
        <span className="block text-[16px] font-semibold">{apple ? "App Store" : "Google Play"}</span>
      </span>
    </a>
  );
}

export function SplitCTA() {
  return (
    <section aria-label="Get started" className="pb-[72px] md:pb-[112px]">
      <Container>
        <Stagger className="grid gap-5 md:grid-cols-2 md:gap-6">
          <StaggerItem>
            <div
              id="get-the-app"
              className="relative flex h-full scroll-mt-24 flex-col overflow-hidden rounded-[32px] p-8 text-white md:p-10"
              style={{
                background:
                  "radial-gradient(420px 300px at 15% 0%, rgb(255 255 255 / 0.35), transparent 70%), radial-gradient(500px 400px at 100% 100%, rgb(9 87 179 / 0.9), transparent 70%), linear-gradient(160deg, #3d93ee 0%, #0b6fe0 50%, #0957b3 100%)",
                boxShadow: "0 30px 60px -20px rgb(11 111 224 / 0.55), inset 0 1px 0 rgb(255 255 255 / 0.35)",
              }}
            >
              <p className="text-[14px] font-medium text-white">For doctors</p>
              <h2 className="mt-3 max-w-[14ch] font-display text-[34px] font-semibold leading-[1.02] tracking-[-0.025em] text-white md:text-[44px]">
                Pick up your next shift.
              </h2>
              <p className="mt-4 max-w-[38ch] text-[17px] text-white">
                Get the app, set up your profile once and apply directly. Keep 100% of the posted rate.
              </p>
              <div className="mt-auto flex flex-wrap gap-3 pt-10">
                <StoreBadge store="apple" />
                <StoreBadge store="google" />
              </div>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div
              id="post-a-shift"
              className="relative flex h-full scroll-mt-24 flex-col overflow-hidden rounded-[32px] p-8 text-white md:p-10"
              style={{
                background:
                  "radial-gradient(460px 320px at 100% 0%, rgb(11 111 224 / 0.6), transparent 70%), radial-gradient(400px 300px at 0% 100%, rgb(124 192 255 / 0.2), transparent 70%), linear-gradient(180deg, #123E73 0%, #0C2C55 100%)",
                boxShadow: "0 30px 60px -20px rgb(18 62 115 / 0.55), inset 0 1px 0 rgb(255 255 255 / 0.12)",
              }}
            >
              <span id="book-a-demo" className="absolute -top-24" aria-hidden="true" />
              <p className="text-[14px] font-medium text-ice">For hospitals &amp; clinics</p>
              <h2 className="mt-3 max-w-[14ch] font-display text-[34px] font-semibold leading-[1.02] tracking-[-0.025em] text-white md:text-[44px]">
                Fill your next roster.
              </h2>
              <p className="mt-4 max-w-[38ch] text-[17px] text-glow">
                Post a shift on StatHospital and reach 700+ verified doctors directly.
              </p>
              <div className="mt-auto flex flex-wrap gap-3 pt-10">
                <a href="#post-a-shift" className="btn btn-white btn-lg">
                  Post a shift <ArrowUpRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
                </a>
                <a href="#book-a-demo" className="btn btn-ghost-dark btn-lg">
                  Book a demo
                </a>
              </div>
            </div>
          </StaggerItem>
        </Stagger>
      </Container>
    </section>
  );
}
