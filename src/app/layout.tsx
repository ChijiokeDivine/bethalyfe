import type { Metadata, Viewport } from "next";
import { Fraunces, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { CookieBanner } from "@/components/cookie-banner";
import { JoinBetaModal } from "@/components/join-beta-modal";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

/* Wordmark-only serif — the single expressive type accent on the page */
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: "BetaLyfe — A doctor on video. No waiting room.",
  description:
    "BetaLyfe is a video-first telehealth clinic for consultations with MDCN-licensed Nigerian doctors. General practice and follow-up care, twenty unhurried minutes, notes the same day.",
  applicationName: "BetaLyfe",
  openGraph: {
    title: "BetaLyfe — A doctor on video. No waiting room.",
    description:
      "Video doctor visits for everyday care, starting with general practice. Clear prices, no waiting room.",
    type: "website",
    siteName: "BetaLyfe",
    images: [
      {
        url: "/images/favicon.png",
        width: 890,
        height: 796,
        alt: "BetaLyfe — a doctor on video. No waiting room.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BetaLyfe — A doctor on video. No waiting room.",
    description:
      "Video doctor visits for everyday care, starting with general practice. Clear prices, no waiting room.",
    images: ["/images/favicon.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#323232",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} ${fraunces.variable} h-full`}
    >
      <body className="flex min-h-full flex-col">
        {children}
        <CookieBanner />
        <JoinBetaModal />
      </body>
    </html>
  );
}
