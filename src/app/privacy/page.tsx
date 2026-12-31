import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy notice — BetaLyfe",
  description:
    "How BetaLyfe collects, uses and protects your information when you use the site or book a video visit.",
  openGraph: {
    title: "Privacy notice — BetaLyfe",
    description:
      "How BetaLyfe collects, uses and protects your information when you use the site or book a video visit.",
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
    title: "Privacy notice — BetaLyfe",
    description:
      "How BetaLyfe collects, uses and protects your information when you use the site or book a video visit.",
    images: ["/images/og.jpg"],
  },
};

const SECTIONS: LegalSection[] = [
  {
    index: "01",
    heading: "What we collect",
    body: [
      "When you join the beta list or book a visit, we collect the details you give us: your contact details, what you tell us in the intake form (symptoms, how long they have lasted and any current medication), and the notes from your consultation.",
    ],
  },
  {
    index: "02",
    heading: "How we use it",
    body: [
      "We use your information to connect you with an MDCN-licensed doctor, run your video consultation, and email your same-day notes and any prescription or lab request.",
      "We never sell medicines, and we never sell your data or share it with advertisers.",
    ],
  },
  {
    index: "03",
    heading: "Your records",
    body: [
      "Consultation notes are encrypted on servers in Nigeria and visible only to the clinicians who need them. You can ask for a PDF export or deletion at any time.",
    ],
  },
  {
    index: "04",
    heading: "Cookies",
    body: [
      "Essential cookies keep BetaLyfe working. Optional cookies help us understand how the service is used. You can accept all or essential only, and change your choice at any time using “Your privacy choices” in the footer.",
    ],
  },
  {
    index: "05",
    heading: "Contact",
    body: [
      <>
        Questions about your information:{" "}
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

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy notice"
      intro="BetaLyfe Health Ltd runs a video-first telehealth clinic. This notice explains what we collect when you use the site or book a visit, why we hold it, and the choices you have."
      updated="December 2026"
      sections={SECTIONS}
    />
  );
}
