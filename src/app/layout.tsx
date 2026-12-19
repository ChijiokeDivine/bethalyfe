import type { Metadata, Viewport } from "next";
import { Fraunces, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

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
  title: "Good Life Meds — We're simplifying the path to the Good Life",
  description:
    "Explore GLP-1 weight loss treatments and daily wellness essentials from Good Life Meds. A 100% online medical review by licensed providers, delivered discreetly to your door.",
  applicationName: "Good Life Meds",
  openGraph: {
    title: "Good Life Meds — We're simplifying the path to the Good Life",
    description:
      "Weight loss, daily wellness, sexual health and hair treatments — reviewed online by licensed providers and delivered to your door.",
    type: "website",
    images: [{ url: "/images/hero-poster.jpg", width: 1600, height: 900 }],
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
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
