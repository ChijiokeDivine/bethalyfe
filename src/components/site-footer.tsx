import { FOOTER_LINKS } from "@/lib/content";
import {
  ArrowIcon,
  FacebookIcon,
  InstagramIcon,
  Logo,
} from "./ui";
import { NewsletterForm } from "./newsletter-form";
import { PrivacyChoicesButton } from "./privacy-choices-button";

function FooterColumn({
  heading,
  links,
  linkPrefix = "",
}: {
  heading: string;
  links: { label: string; href: string }[];
  linkPrefix?: string;
}) {
  return (
    <div className="border-t border-dotted border-white/25 pt-7">
      <h3 className="font-mono text-[10.5px] leading-none tracking-[0.08em] text-white/80 uppercase">
        {heading}
      </h3>
      <ul className="mt-7 space-y-0.5">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={`${linkPrefix}${link.href}`}
              className="inline-flex items-baseline text-[16.5px] leading-[1.22] tracking-[-0.008em] text-white transition-colors duration-150 ease-standard hover:text-sage-soft"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter({ linkPrefix = "" }: { linkPrefix?: string }) {
  const [categories, popular, resources] = FOOTER_LINKS;

  return (
    <footer
      id="footer"
      aria-labelledby="footer-title"
      className="on-dark bg-cream pt-2 text-white"
    >
      {/* Charcoal panel */}
      <div className="mx-4 rounded-[10px] bg-charcoal">
        {/* Top bar: wordmark centred, socials right */}
        <div className="px-5 pt-7 md:px-10">
          <div className="relative flex min-h-10 items-center justify-between md:justify-center">
            <Logo className="text-[27px] text-white" />
            <div className="flex items-center gap-2 md:absolute md:right-0">
              <a
                href={`${linkPrefix}#top`}
                aria-label="BetaLyfe on Instagram"
                className="flex size-10 items-center justify-center rounded-full bg-charcoal-deep text-white transition-colors duration-150 ease-standard hover:bg-scrim"
              >
                <InstagramIcon />
              </a>
              <a
                href={`${linkPrefix}#top`}
                aria-label="BetaLyfe on Facebook"
                className="flex size-10 items-center justify-center rounded-full bg-charcoal-deep text-white transition-colors duration-150 ease-standard hover:bg-scrim"
              >
                <FacebookIcon />
              </a>
            </div>
          </div>

          <h2
            id="footer-title"
            className="mx-auto mt-16 max-w-[760px] text-center text-[length:clamp(2.3rem,1.15rem+3.6vw,4.05rem)] leading-[0.97] font-normal tracking-[-0.022em] text-balance text-white md:mt-24"
          >
            Healthcare that fits in your browser.
          </h2>
        </div>

        {/* Columns + CTA */}
        <div className="mt-12 grid gap-10 px-5 pb-16 md:px-10 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)] lg:gap-x-8 lg:pb-20 lg:pl-12 lg:pr-2 xl:grid-cols-[minmax(0,1fr)_456px] xl:gap-x-12 xl:pl-[clamp(3.5rem,8.89vw,128px)]">
          <div className="min-w-0">
            <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
              <FooterColumn {...categories} linkPrefix={linkPrefix} />
              <FooterColumn {...popular} linkPrefix={linkPrefix} />
              <div className="col-span-2 sm:col-span-1">
                <FooterColumn {...resources} linkPrefix={linkPrefix} />
              </div>
            </div>

            {/* Support inboxes */}
            <div className="mt-16 grid gap-8 sm:grid-cols-3 sm:gap-x-8">
              <div className="border-t border-dotted border-white/25 pt-7">
                <h3 className="max-w-[240px] font-mono text-[10.5px] leading-[1.5] tracking-[0.08em] text-white/80 uppercase">
                  For early access and general questions:
                </h3>
                <a
                  href="mailto:hello@betalyfe.com.ng"
                  className="mt-6 inline-block text-[18px] leading-none text-white underline-offset-4 transition-colors duration-150 ease-standard hover:text-sage-soft hover:underline"
                >
                  hello@betalyfe.com.ng
                </a>
              </div>
              <div className="hidden sm:block" aria-hidden="true" />
              <div className="border-t border-dotted border-white/25 pt-7">
                <h3 className="max-w-[200px] font-mono text-[10.5px] leading-[1.5] tracking-[0.08em] text-white/80 uppercase">
                  For complaints and privacy:
                </h3>
                <a
                  href="mailto:complaints@betalyfe.com.ng"
                  className="mt-6 inline-block text-[18px] leading-none text-white underline-offset-4 transition-colors duration-150 ease-standard hover:text-sage-soft hover:underline"
                >
                  complaints@betalyfe.com.ng
                </a>
              </div>
            </div>

            {/* Newsletter */}
            <div className="mt-14 border-t border-dotted border-white/25 pt-9">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
               
                <NewsletterForm />
              </div>
            </div>
          </div>

          {/* CTA card + member login */}
          <div className="min-w-0">
            <div className="relative flex h-[280px] flex-col overflow-hidden rounded-[10px] bg-sage px-4 pt-7 pb-7 sm:px-6 md:h-[332px]">
              <p className="type-eyebrow text-white/90">
                Ready when you are
              </p>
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
            <div className="mt-4 flex lg:justify-end">
              <a
                href={`${linkPrefix}#footer`}
                data-join-modal
                className="btn btn-white w-full justify-center gap-2.5 px-6 sm:w-[228px]"
              >
                <ArrowIcon />
                Join early access
              </a>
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
              href={`${linkPrefix}#faq`}
              className="underline decoration-ink-warm/60 underline-offset-2 transition-colors duration-150 ease-standard hover:text-charcoal-deep"
            >
              Terms of service
            </a>
          </li>
          <li>
            <a
              href={`${linkPrefix}#faq`}
              className="underline decoration-ink-warm/60 underline-offset-2 transition-colors duration-150 ease-standard hover:text-charcoal-deep"
            >
              Consent &amp; terms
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
