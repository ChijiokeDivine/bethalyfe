import { ArrowIcon, Logo } from "./ui";
import { NewsletterForm } from "./newsletter-form";
import { PrivacyChoicesButton } from "./privacy-choices-button";

const FOOTER_NAV = [
  { label: "Care", href: "#weight-loss" },
  { label: "How it works", href: "#process" },
  { label: "FAQ", href: "#faq" },
];

export function SiteFooter({ linkPrefix = "" }: { linkPrefix?: string }) {
  return (
    <footer
      id="footer"
      aria-labelledby="footer-title"
      className="on-dark bg-cream pt-2 text-white"
    >
      {/* Charcoal panel */}
      <div className="mx-4 rounded-[10px] bg-charcoal">
        <div className="px-5 pt-8 pb-12 md:px-10 lg:px-12 lg:pt-10 lg:pb-16">
          <div className="flex items-center justify-between gap-6">
            <Logo className="text-[27px] text-white" />
            <a
              href={`${linkPrefix}#top`}
              className="inline-flex h-11 items-center gap-2 rounded-[2px] text-[15px] font-medium text-white transition-colors duration-150 ease-standard hover:text-sage-soft"
            >
              Back to top
              <ArrowIcon className="size-4 -rotate-90" />
            </a>
          </div>

          <h2
            id="footer-title"
            className="mt-14 max-w-[720px] text-[length:clamp(2.3rem,1.15rem+3.6vw,4.05rem)] leading-[0.97] font-normal tracking-[-0.022em] text-balance text-white lg:mt-20"
          >
            Healthcare that fits in your browser.
          </h2>

          <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-x-8">
            {/* Real in-page links */}
            <nav aria-label="Footer" className="lg:col-span-3">
              <h3 className="font-mono text-[10.5px] leading-none tracking-[0.08em] text-white/80 uppercase">
                Explore
              </h3>
              <ul className="mt-6 space-y-0.5">
                {FOOTER_NAV.map((link) => (
                  <li key={link.href}>
                    <a
                      href={`${linkPrefix}${link.href}`}
                      className="inline-flex min-h-10 items-baseline text-[17px] leading-[1.22] tracking-[-0.008em] text-white transition-colors duration-150 ease-standard hover:text-sage-soft"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Support + newsletter */}
            <div className="lg:col-span-5">
              <div className="grid gap-8 sm:grid-cols-2 sm:gap-x-8">
                <div>
                  <h3 className="font-mono text-[10.5px] leading-[1.5] tracking-[0.08em] text-white/80 uppercase">
                    Early access and general questions
                  </h3>
                  <a
                    href="mailto:hello@betalyfe.com.ng"
                    className="mt-5 inline-block text-[17px] leading-snug text-white underline-offset-4 transition-colors duration-150 ease-standard hover:text-sage-soft hover:underline"
                  >
                    hello@betalyfe.com.ng
                  </a>
                </div>
                <div>
                  <h3 className="font-mono text-[10.5px] leading-[1.5] tracking-[0.08em] text-white/80 uppercase">
                    Complaints and privacy
                  </h3>
                  <a
                    href="mailto:complaints@betalyfe.com.ng"
                    className="mt-5 inline-block text-[17px] leading-snug text-white underline-offset-4 transition-colors duration-150 ease-standard hover:text-sage-soft hover:underline"
                  >
                    complaints@betalyfe.com.ng
                  </a>
                </div>
              </div>
              <div className="mt-10 border-t border-dotted border-white/25 pt-8">
                <NewsletterForm />
              </div>
            </div>

            {/* CTA card */}
            <div className="lg:col-span-4">
              <div className="relative flex h-[240px] flex-col overflow-hidden rounded-[10px] bg-sage px-5 pt-7 pb-7 sm:px-6">
                <p className="type-eyebrow text-white/90">Ready when you are</p>
                <a
                  href={`${linkPrefix}#footer`}
                  data-join-modal
                  className="mt-auto block rounded-[2px] focus-visible:outline-offset-4"
                >
                  <span className="block text-[length:clamp(1.6rem,0.5rem+2.35vw,2.7rem)] leading-[0.95] font-normal tracking-[-0.03em] whitespace-nowrap text-white">
                    Join early access
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Legal bar on the cream canvas */}
      <div className="shell flex flex-col items-center gap-4 py-6 text-[13.5px] leading-[1.4] text-ink-warm md:flex-row md:flex-wrap md:justify-between md:gap-x-6">
        <p className="order-1 text-center md:text-left">
          © 2026 BetaLyfe Health Ltd. All rights reserved.
        </p>
        <ul className="order-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 md:order-2">
          <li>
            <a
              href="/privacy"
              className="underline decoration-ink-warm/60 underline-offset-2 transition-colors duration-150 ease-standard hover:text-charcoal-deep"
            >
              Privacy notice
            </a>
          </li>
          <li>
            <a
              href="/terms"
              className="underline decoration-ink-warm/60 underline-offset-2 transition-colors duration-150 ease-standard hover:text-charcoal-deep"
            >
              Terms of service
            </a>
          </li>
        </ul>
        <div className="order-2 md:order-3">
          <PrivacyChoicesButton />
        </div>
      </div>
    </footer>
  );
}
