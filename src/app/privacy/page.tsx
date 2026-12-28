import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Privacy notice — BetaLyfe",
  description:
    "How BetaLyfe collects, uses and protects your information when you use the site or book a video visit.",
};

const SECTIONS: { index: string; heading: string; body: ReactNode[] }[] = [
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
    <div id="top" className="bg-cream text-charcoal-deep">
      <SiteHeader linkPrefix="/" />

      <main className="flex-1">
        <section
          aria-labelledby="privacy-title"
          className="shell pt-32 pb-20 md:pt-44 md:pb-28"
        >
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-6">
            <div className="lg:col-span-5">
              <p className="type-eyebrow text-sage">Legal</p>
              <h1
                id="privacy-title"
                className="type-section mt-4 text-charcoal-deep"
              >
                Privacy notice
              </h1>
              <p className="mt-7 max-w-[380px] text-[16px] leading-[1.55] text-ink-warm">
                BetaLyfe Health Ltd runs a video-first telehealth clinic. This
                notice explains what we collect when you use the site or book a
                visit, why we hold it, and the choices you have.
              </p>
              <p className="mt-6 border-t border-dotted border-charcoal-deep/40 pt-5 font-mono text-[10.5px] tracking-[0.08em] text-ink-muted uppercase">
                Last updated · December 2026
              </p>
            </div>

            <ul className="border-t border-dotted border-charcoal-deep/40 lg:col-span-6 lg:col-start-7">
              {SECTIONS.map((section) => (
                <li
                  key={section.index}
                  className="grid gap-3 border-b border-dotted border-charcoal-deep/40 py-8 sm:grid-cols-[56px_1fr] sm:gap-6"
                >
                  <span className="font-mono text-[11px] leading-[1.9] tracking-[0.09em] text-sage uppercase">
                    {section.index}
                  </span>
                  <div>
                    <h2 className="text-[22px] leading-[1.15] font-normal tracking-[-0.014em] text-charcoal-deep">
                      {section.heading}
                    </h2>
                    {section.body.map((paragraph, index) => (
                      <p
                        key={index}
                        className="mt-3 max-w-[520px] text-[15px] leading-[1.6] text-ink-warm"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <SiteFooter linkPrefix="/" />
    </div>
  );
}
