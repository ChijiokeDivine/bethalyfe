import { FOOTER_LINKS } from "@/lib/content";
import {
  ArrowIcon,
  FacebookIcon,
  InstagramIcon,
  Logo,
  Rx,
} from "./ui";
import { NewsletterForm } from "./newsletter-form";

/** Generic verification seal — stand-in for the third-party pharmacy seal */
function VerifiedSeal() {
  return (
    <svg
      viewBox="0 0 64 72"
      role="img"
      aria-label="Verified pharmacy"
      className="h-[70px] w-[62px] shrink-0"
    >
      <path
        d="M32 3 58 18v30L32 68 6 48V18L32 3Z"
        fill="var(--color-seal-navy)"
        stroke="var(--color-seal-sky)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 9 53 21v25L32 61 11 46V21L32 9Z"
        fill="none"
        stroke="var(--color-seal-sky)"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      <text
        x="32"
        y="27"
        textAnchor="middle"
        fill="white"
        fontSize="9.5"
        fontWeight="700"
        fontFamily="var(--font-sans)"
      >
        Verified
      </text>
      <text
        x="32"
        y="36"
        textAnchor="middle"
        fill="var(--color-seal-sky)"
        fontSize="7"
        letterSpacing="0.08em"
        fontFamily="var(--font-mono)"
      >
        PHARMACY
      </text>
      <circle cx="32" cy="48" r="8" fill="var(--color-seal-check)" />
      <path
        d="m28.4 48.2 2.5 2.5 4.8-5.2"
        fill="none"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PrivacyChoicesIcon() {
  return (
    <svg viewBox="0 0 28 14" aria-hidden="true" className="h-3.5 w-7">
      <rect
        x="0.5"
        y="0.5"
        width="27"
        height="13"
        rx="6.5"
        fill="var(--color-privacy-blue)"
      />
      <path
        d="m6.2 7.2 2 2 3.6-4"
        fill="none"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m18.6 4.6 4 4.8m0-4.8-4 4.8"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function FooterColumn({
  heading,
  links,
}: {
  heading: string;
  links: { label: string; href: string; rx?: boolean }[];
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
              href={link.href}
              className="inline-flex items-baseline text-[16.5px] leading-[1.22] tracking-[-0.008em] text-white transition-colors duration-150 ease-standard hover:text-sage-soft"
            >
              {link.label}
              {link.rx ? <Rx /> : null}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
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
                href="#top"
                aria-label="Good Life on Instagram"
                className="flex size-10 items-center justify-center rounded-full bg-charcoal-deep text-white transition-colors duration-150 ease-standard hover:bg-scrim"
              >
                <InstagramIcon />
              </a>
              <a
                href="#top"
                aria-label="Good Life on Facebook"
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
            Transform your health, transform your life
          </h2>
        </div>

        {/* Columns + CTA */}
        <div className="mt-12 grid gap-10 px-5 pb-16 md:px-10 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)] lg:gap-x-8 lg:pb-20 lg:pl-12 lg:pr-2 xl:grid-cols-[minmax(0,1fr)_456px] xl:gap-x-12 xl:pl-[clamp(3.5rem,8.89vw,128px)]">
          <div className="min-w-0">
            <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
              <FooterColumn {...categories} />
              <FooterColumn {...popular} />
              <div className="col-span-2 sm:col-span-1">
                <FooterColumn {...resources} />
              </div>
            </div>

            {/* Support inboxes */}
            <div className="mt-16 grid gap-8 sm:grid-cols-3 sm:gap-x-8">
              <div className="border-t border-dotted border-white/25 pt-7">
                <h3 className="max-w-[240px] font-mono text-[10.5px] leading-[1.5] tracking-[0.08em] text-white/80 uppercase">
                  For support &amp; questions about your order:
                </h3>
                <a
                  href="mailto:care@goodlifemeds.com"
                  className="mt-6 inline-block text-[18px] leading-none text-white underline-offset-4 transition-colors duration-150 ease-standard hover:text-sage-soft hover:underline"
                >
                  care@goodlifemeds.com
                </a>
              </div>
              <div className="hidden sm:block" aria-hidden="true" />
              <div className="border-t border-dotted border-white/25 pt-7">
                <h3 className="max-w-[200px] font-mono text-[10.5px] leading-[1.5] tracking-[0.08em] text-white/80 uppercase">
                  For all other questions:
                </h3>
                <a
                  href="mailto:info@goodlifemeds.com"
                  className="mt-6 inline-block text-[18px] leading-none text-white underline-offset-4 transition-colors duration-150 ease-standard hover:text-sage-soft hover:underline"
                >
                  info@goodlifemeds.com
                </a>
              </div>
            </div>

            {/* Newsletter */}
            <div className="mt-14 border-t border-dotted border-white/25 pt-9">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
                <VerifiedSeal />
                <NewsletterForm />
              </div>
            </div>
          </div>

          {/* CTA card + member login */}
          <div className="min-w-0">
            <div className="relative flex h-[280px] flex-col overflow-hidden rounded-[10px] bg-sage px-4 pt-7 pb-7 sm:px-6 md:h-[332px]">
              <p className="type-eyebrow text-white/90">
                Ready to get started?
              </p>
              <a
                href="#weight-loss"
                className="mt-auto block rounded-[2px] focus-visible:outline-offset-4"
              >
                <span className="block text-[length:clamp(1.6rem,0.5rem+2.35vw,2.7rem)] leading-[0.95] font-normal tracking-[-0.03em] whitespace-nowrap text-white">
                  Find your treatment
                </span>
              </a>
            </div>
            <div className="mt-4 flex lg:justify-end">
              <a
                href="#top"
                className="btn btn-white w-full justify-center gap-2.5 px-6 sm:w-[228px]"
              >
                <ArrowIcon />
                Member Login
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Legal bar on the cream canvas */}
      <div className="shell flex flex-col items-center gap-4 py-6 text-[13.5px] leading-[1.4] text-ink-warm md:flex-row md:flex-wrap md:justify-between md:gap-x-6">
        <p className="order-1 text-center md:text-left">
          © 2026 Good Life Meds LLC. All rights reserved.
        </p>
        <ul className="order-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 md:order-2">
          <li>
            <a
              href="#faq"
              className="underline decoration-ink-warm/60 underline-offset-2 transition-colors duration-150 ease-standard hover:text-charcoal-deep"
            >
              Privacy Policy
            </a>
          </li>
          <li>
            <a
              href="#faq"
              className="underline decoration-ink-warm/60 underline-offset-2 transition-colors duration-150 ease-standard hover:text-charcoal-deep"
            >
              Terms &amp; Conditions
            </a>
          </li>
          <li>
            <a
              href="#faq"
              className="underline decoration-ink-warm/60 underline-offset-2 transition-colors duration-150 ease-standard hover:text-charcoal-deep"
            >
              Telehealth Consent
            </a>
          </li>
        </ul>
        <a
          href="#faq"
          className="order-2 inline-flex items-center gap-1.5 text-[13px] font-medium text-charcoal-deep md:order-3"
        >
          <PrivacyChoicesIcon />
          Your Privacy Choices
        </a>
      </div>
    </footer>
  );
}
