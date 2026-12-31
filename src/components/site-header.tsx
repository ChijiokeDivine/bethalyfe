"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { Menu, User, X } from "lucide-react";
import { Dialog } from "./ui";

const LOGO_SRC = "/images/logo.png";

/** Real in-page sections — no dead routes or fake service pages. */
const NAV_LINKS = [
  { label: "Care", href: "#weight-loss" },
  { label: "How it works", href: "#process" },
  { label: "FAQ", href: "#faq" },
];

/* -------------------------------------------------------------------------- */
/* Header — floating glass bar (760 × 54, 13px from the top, centred)          */
/* -------------------------------------------------------------------------- */

export function SiteHeader({ linkPrefix = "" }: { linkPrefix?: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  return (
    <header className="on-dark fixed inset-x-0 top-0 z-50 text-white">
      <div className="relative mx-auto mt-[13px] h-[54px] w-[min(760px,calc(100vw-32px))]">
        {/* Frosted glass shell — dark-tinted so white labels stay AA over cream sections */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-[4px] bg-charcoal/70 shadow-[0_10px_30px_-14px_rgb(0_0_0/0.5)] ring-1 ring-white/10 backdrop-blur-[50px]"
        />

        <div className="relative flex h-full items-center justify-between pl-4 sm:pl-6">
          <a
            href={`${linkPrefix}#top`}
            aria-label="BetaLyfe — back to top"
            className="shrink-0 rounded-[2px] text-white"
          >
            <Image
              src={LOGO_SRC}
              alt="BetaLyfe"
              width={600}
              height={156}
              priority
              className="h-8 w-auto"
            />
          </a>

          {/* Desktop navigation */}
          <nav
            aria-label="Primary"
            className="absolute left-1/2 hidden -translate-x-1/2 lg:block"
          >
            <ul className="flex items-center gap-7">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={`${linkPrefix}${link.href}`}
                    className="flex h-11 items-center rounded-[2px] text-[16px] leading-none whitespace-nowrap text-white/95 transition-colors duration-150 ease-standard hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex h-full shrink-0 items-center">
            <a
              href={`${linkPrefix}#footer`}
              data-join-modal
              className="mr-[1.5px] hidden h-[51px] items-center justify-center gap-2 rounded-[2px] bg-charcoal-deep px-6 text-[16px] leading-none font-medium text-white transition-colors duration-150 ease-standard hover:bg-scrim sm:inline-flex"
            >
              <User aria-hidden="true" className="size-3.5" strokeWidth={1.6} />
              Join beta
            </a>
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              className="mr-1 flex size-11 items-center justify-center rounded-[3px] text-white transition-colors duration-150 ease-standard hover:bg-white/10 lg:hidden"
            >
              <Menu aria-hidden="true" className="size-6" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <Dialog
        open={mobileOpen}
        onClose={closeMobile}
        labelledBy="mobile-menu-title"
        className="modal-drawer w-[min(420px,100vw)] bg-cream text-charcoal-deep"
      >
        <div className="flex h-full flex-col overflow-y-auto p-6">
          <div className="flex items-center justify-between">
            <h2 id="mobile-menu-title" className="sr-only">
              Site menu
            </h2>
            {/* Logo is cream-on-transparent, so give it a dark chip on the cream drawer */}
            <span className="inline-flex items-center rounded-[4px] bg-charcoal-deep px-3 py-2">
              <Image
                src={LOGO_SRC}
                alt="BetaLyfe"
                width={600}
                height={156}
                className="h-7 w-auto"
              />
            </span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={closeMobile}
              className="-mr-2 flex size-11 items-center justify-center rounded-[3px] text-charcoal-deep transition-colors duration-150 ease-standard hover:bg-cream-2"
            >
              <X aria-hidden="true" className="size-6" strokeWidth={1.6} />
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-8">
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={`${linkPrefix}${link.href}`}
                    onClick={closeMobile}
                    className="flex min-h-14 items-center border-b border-hairline-warm py-3 text-[24px] leading-none tracking-[-0.02em] text-charcoal-deep transition-colors duration-150 ease-standard hover:text-sage"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto pt-10">
            <a
              href={`${linkPrefix}#footer`}
              data-join-modal
              onClick={closeMobile}
              className="btn btn-dark w-full"
            >
              <User aria-hidden="true" className="size-4" strokeWidth={1.6} />
              Join beta
            </a>
          </div>
        </div>
      </Dialog>
    </header>
  );
}
