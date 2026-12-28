import type { ReactNode } from "react";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";

export type LegalSection = {
  index: string;
  heading: string;
  body: ReactNode[];
};

export function LegalPage({
  title,
  intro,
  updated,
  sections,
}: {
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <div id="top" className="bg-cream text-charcoal-deep">
      <SiteHeader linkPrefix="/" />

      <main className="flex-1">
        <section
          aria-labelledby="legal-title"
          className="shell pt-32 pb-20 md:pt-44 md:pb-28"
        >
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-6">
            <div className="lg:col-span-5">
              <p className="type-eyebrow text-sage">Legal</p>
              <h1
                id="legal-title"
                className="type-section mt-4 text-charcoal-deep"
              >
                {title}
              </h1>
              <p className="mt-7 max-w-[380px] text-[16px] leading-[1.55] text-ink-warm">
                {intro}
              </p>
              <p className="mt-6 border-t border-dotted border-charcoal-deep/40 pt-5 font-mono text-[10.5px] tracking-[0.08em] text-ink-muted uppercase">
                Last updated · {updated}
              </p>
            </div>

            <ul className="border-t border-dotted border-charcoal-deep/40 lg:col-span-6 lg:col-start-7">
              {sections.map((section) => (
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
