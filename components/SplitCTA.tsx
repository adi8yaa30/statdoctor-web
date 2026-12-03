import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import appStore from "@/assets/app-store-badge.svg";
import googlePlay from "@/assets/google-play-badge.svg";
import { Container, Glow } from "./ui";
import { Stagger, StaggerItem } from "./motion";

function StoreBadge({ store }: { store: "apple" | "google" }) {
  const apple = store === "apple";
  return (
    <a
      href="#get-the-app"
      className="rounded-[10px] transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgb(4_22_52/0.35)]"
    >
      <Image
        src={apple ? appStore : googlePlay}
        alt={apple ? "Download on the App Store" : "Get it on Google Play"}
        className="h-12 w-auto md:h-[52px]"
      />
    </a>
  );
}

export function SplitCTA() {
  return (
    <section data-anim="on" aria-label="Get started" className="pb-[72px] md:pb-[112px]">
      <Container>
        <Stagger className="grid gap-5 md:grid-cols-2 md:gap-6">
          <StaggerItem>
            <div
              id="get-the-app"
              className="relative isolate flex h-full scroll-mt-24 flex-col overflow-hidden rounded-[32px] p-8 text-white md:p-10"
              style={{
                background: "linear-gradient(160deg, #3d93ee 0%, #0b6fe0 50%, #0957b3 100%)",
                boxShadow: "0 30px 60px -20px rgb(11 111 224 / 0.55), inset 0 1px 0 rgb(255 255 255 / 0.35)",
              }}
            >
              <Glow color="rgb(255 255 255 / 0.35)" className="-left-[20%] -top-[40%] -z-10 h-[420px] w-[560px]" variant="a" />
              <Glow color="rgb(9 87 179 / 0.9)" className="-bottom-[40%] -right-[20%] -z-10 h-[480px] w-[600px]" variant="b" />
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
              className="relative isolate flex h-full scroll-mt-24 flex-col overflow-hidden rounded-[32px] p-8 text-white md:p-10"
              style={{
                background: "linear-gradient(180deg, #123E73 0%, #0C2C55 100%)",
                boxShadow: "0 30px 60px -20px rgb(18 62 115 / 0.55), inset 0 1px 0 rgb(255 255 255 / 0.12)",
              }}
            >
              <Glow color="rgb(11 111 224 / 0.65)" className="-right-[25%] -top-[45%] -z-10 h-[460px] w-[600px]" variant="b" />
              <Glow color="rgb(124 192 255 / 0.22)" className="-bottom-[40%] -left-[20%] -z-10 h-[400px] w-[520px]" variant="a" />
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
