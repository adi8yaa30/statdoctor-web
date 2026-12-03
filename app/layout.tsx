import type { Metadata, Viewport } from "next";
import { Geist, Inter, Inter_Tight } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";

const interTight = Inter_Tight({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-inter-tight", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const geist = Geist({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-geist", display: "swap" });

export const metadata: Metadata = {
  title: "StatDoctor · Locum shifts, direct. 0% commission.",
  description:
    "Australia's first locum doctor marketplace. Doctors find and apply for shifts directly with hospitals, health networks and GP clinics. No agency, 0% commission.",
  metadataBase: new URL("https://statdoctor.app"),
  openGraph: {
    title: "StatDoctor · Locum shifts, direct.",
    description: "The operating system for clinical staffing. Find. Verify. Deploy.",
    type: "website",
    locale: "en_AU",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B6FE0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={`${interTight.variable} ${inter.variable} ${geist.variable}`}>
      <body>
        <div className="page-bg" aria-hidden="true" />
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
