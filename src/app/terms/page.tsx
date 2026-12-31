import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms of service — BetaLyfe",
  description:
    "The terms that cover your use of the BetaLyfe website and video consultations.",
  openGraph: {
    title: "Terms of service — BetaLyfe",
    description:
      "The terms that cover your use of the BetaLyfe website and video consultations.",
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
    title: "Terms of service — BetaLyfe",
    description:
      "The terms that cover your use of the BetaLyfe website and video consultations.",
    images: ["/images/og.jpg"],
  },
};

const SECTIONS: LegalSection[] = [
  {
    index: "01",
    heading: "The service",
    body: [
      "BetaLyfe connects you with MDCN-licensed doctors for video consultations. Every visit is one doctor, one patient, twenty unhurried minutes, with notes and any prescription or lab request emailed the same day.",
      "Video care is not for emergencies (call 112), physical exams, scans, controlled drugs, antenatal care past twenty weeks, or infants under three months with fever. If in-person care is needed, we say so and refund the visit.",
    ],
  },
  {
    index: "02",
    heading: "Pricing and payment",
    body: [
      "You see the full price before you book and pay once per visit. There is no subscription and no HMO or insurance claims. Early-access members get their first visit free.",
      "Medicines and lab tests are paid separately at any licensed pharmacy or lab.",
    ],
  },
  {
    index: "03",
    heading: "Prescriptions and labs",
    body: [
      "After a video visit, your doctor emails same-day notes and any prescription or lab request for you to use at any licensed pharmacy or lab. We never sell medicines.",
    ],
  },
  {
    index: "04",
    heading: "Your responsibilities",
    body: [
      "Give accurate, complete information about your symptoms, medication and medical history. Use the service for yourself, keep your booking details private, and follow your doctor’s advice, including seeking in-person or emergency care when directed.",
    ],
  },
  {
    index: "05",
    heading: "Records and privacy",
    body: [
      <>
        Your notes are encrypted on servers in Nigeria, exportable as PDF, never
        sold and never shared with advertisers. Read our{" "}
        <a
          href="/privacy"
          className="text-charcoal-deep underline decoration-ink-warm/50 underline-offset-2 transition-colors duration-150 ease-standard hover:text-sage"
        >
          Privacy notice
        </a>{" "}
        for how we handle your information.
      </>,
    ],
  },
  {
    index: "06",
    heading: "Contact",
    body: [
      <>
        Questions about these terms:{" "}
        <a
          href="mailto:hello@betalyfe.com.ng"
          className="text-charcoal-deep underline decoration-ink-warm/50 underline-offset-2 transition-colors duration-150 ease-standard hover:text-sage"
        >
          hello@betalyfe.com.ng
        </a>
        . For complaints and privacy requests:{" "}
        <a
          href="mailto:complaints@betalyfe.com.ng"
          className="text-charcoal-deep underline decoration-ink-warm/50 underline-offset-2 transition-colors duration-150 ease-standard hover:text-sage"
        >
          complaints@betalyfe.com.ng
        </a>
        .
      </>,
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of service"
      intro="These terms cover your use of the BetaLyfe website and video consultations. By joining the beta list or booking a visit, you agree to them."
      updated="December 2026"
      sections={SECTIONS}
    />
  );
}
