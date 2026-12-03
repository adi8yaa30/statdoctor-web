import { ModeProvider } from "@/components/ModeProvider";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { StatsStrip } from "@/components/StatsStrip";
import { ZeroBand } from "@/components/ZeroBand";
import { FeatureCards } from "@/components/FeatureCards";
import { StatHospital } from "@/components/StatHospital";
import { Comparison } from "@/components/Comparison";
import { PhotoStrip } from "@/components/PhotoStrip";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { SplitCTA } from "@/components/SplitCTA";
import { Footer } from "@/components/Footer";
import { AnimationGate } from "@/components/AnimationGate";

export default function Home() {
  return (
    <ModeProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main" className="overflow-x-clip">
        <div id="top" />
        <Hero />
        <StatsStrip />
        <ZeroBand />
        <FeatureCards />
        <StatHospital />
        <Comparison />
        <PhotoStrip />
        <Testimonials />
        <FAQ />
        <SplitCTA />
        <Footer />
      </main>
      <AnimationGate />
    </ModeProvider>
  );
}
