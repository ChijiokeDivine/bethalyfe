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

function getSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  // Vercel exposes these automatically, so og:image URLs stay absolute in production
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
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
        url: "/images/og.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "BetaLyfe wordmark on a textured green background.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BetaLyfe — A doctor on video. No waiting room.",
    description:
      "Video doctor visits for everyday care, starting with general practice. Clear prices, no waiting room.",
    images: ["/images/og.jpg"],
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
