"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, User, X } from "lucide-react";
import { NAV_CATEGORIES, type NavCategory } from "@/lib/content";
import { cn } from "@/lib/utils";
import { ArrowIcon, Dialog, Logo, Rx } from "./ui";

/* -------------------------------------------------------------------------- */
/* Desktop mega-menu panel                                                     */
/* -------------------------------------------------------------------------- */

function MegaPanel({
  category,
  onNavigate,
  linkPrefix = "",
}: {
  category: NavCategory;
  onNavigate: () => void;
  linkPrefix?: string;
}) {
  return (
    <div
      id={`nav-panel-${category.id}`}
      role="region"
      aria-label={`${category.label} services`}
      className="rounded-[10px] bg-cream p-2.5 text-charcoal-deep shadow-xl ring-1 ring-scrim/10"
    >
      <div className="grid gap-6 rounded-[6px] p-5 sm:grid-cols-[220px_1fr] md:p-6">
        <div>
          <p className="type-eyebrow text-sage">{category.label}</p>
          <p className="mt-3 text-[15px] leading-[1.4] text-ink-warm">
            {category.blurb}
          </p>
          <a
            href={`${linkPrefix}${category.href}`}
            onClick={onNavigate}
            className="btn btn-dark mt-6"
          >
            {category.viewLabel}
            <ArrowIcon />
          </a>
        </div>
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {category.links.map((link) => (
            <li key={link.name}>
              <a
                href={`${linkPrefix}${category.href}`}
                onClick={onNavigate}
                className="group flex min-h-11 items-center justify-between gap-3 border-b border-hairline-warm text-[16px] leading-tight text-charcoal-deep transition-colors duration-150 ease-standard hover:text-sage"
              >
                <span>
                  {link.name}
                  {link.rx ? <Rx /> : null}
                </span>
                <ArrowIcon className="size-3.5 -translate-x-1 text-sage opacity-0 transition-[opacity,translate] duration-150 ease-out group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Header — floating glass bar (904 × 54, 13px from the top, centred)          */
/* -------------------------------------------------------------------------- */

export function SiteHeader({ linkPrefix = "" }: { linkPrefix?: string }) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  /** True while the open mega menu was opened purely by hovering its trigger */
  const hoverOpenedRef = useRef(false);

  const closeMenu = useCallback(() => {
    hoverOpenedRef.current = false;
    setOpenMenu(null);
  }, []);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  // Escape closes the mega menu and returns focus to its trigger
  useEffect(() => {
    if (!openMenu) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const trigger = document.getElementById(`nav-trigger-${openMenu}`);
      setOpenMenu(null);
      trigger?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [openMenu]);

  const handleBlur = (event: React.FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setOpenMenu(null);
    }
  };

  return (
    <header
      onBlur={handleBlur}
      onMouseLeave={closeMenu}
      className="on-dark fixed inset-x-0 top-0 z-50 text-white"
    >
      <div className="relative mx-auto mt-[13px] h-[54px] w-[min(904px,calc(100vw-32px))]">
        {/* Frosted glass shell — dark-tinted so white labels stay AA over cream sections */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-[4px] bg-charcoal/70 shadow-[0_10px_30px_-14px_rgb(0_0_0/0.5)] ring-1 ring-white/10 backdrop-blur-[50px]"
        />

        <div className="relative flex h-full items-center justify-between pl-4 sm:pl-6">
          <a
            href={`${linkPrefix}#top`}
            aria-label="BetaLyfe — back to top"
            onClick={closeMenu}
            className="shrink-0 rounded-[2px] text-white"
          >
            <Logo />
          </a>

          {/* Desktop navigation */}
          <nav
            aria-label="Primary"
            className="absolute left-1/2 hidden w-max -translate-x-1/2 lg:block"
          >
            <ul className="flex items-center gap-[13px]">
              {NAV_CATEGORIES.map((category, index) => {
                const isOpen = openMenu === category.id;
                return (
                  <li key={category.id} className="flex items-center gap-[13px]">
                    {index > 0 ? (
                      <span
                        aria-hidden="true"
                        className="h-4 w-px bg-white/20"
                      />
                    ) : null}
                    <button
                      type="button"
                      id={`nav-trigger-${category.id}`}
                      aria-expanded={isOpen}
                      aria-controls={`nav-panel-${category.id}`}
                      onClick={(event) => {
                        // A pointer click right after hover-open shouldn't toggle it shut
                        if (isOpen && event.detail > 0 && hoverOpenedRef.current) {
                          hoverOpenedRef.current = false;
                          return;
                        }
                        closeMenu();
                        if (!isOpen) setOpenMenu(category.id);
                      }}
                      onMouseEnter={() => {
                        hoverOpenedRef.current = true;
                        setOpenMenu(category.id);
                      }}
                      className={cn(
                        "flex h-11 items-center rounded-[2px] text-[16px] leading-none whitespace-nowrap text-white/95 transition-colors duration-150 ease-standard hover:text-white",
                        isOpen && "text-white",
                      )}
                    >
                      {category.label}
                    </button>
                  </li>
                );
              })}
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

        {/* Desktop mega menu — floats below the bar */}
        {openMenu ? (
          <div className="absolute top-full left-1/2 hidden w-[min(945px,calc(100vw-32px))] -translate-x-1/2 pt-[26px] lg:block">
            {NAV_CATEGORIES.filter((c) => c.id === openMenu).map((c) => (
              <MegaPanel
                key={c.id}
                category={c}
                onNavigate={closeMenu}
                linkPrefix={linkPrefix}
              />
            ))}
          </div>
        ) : null}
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
            <span className="text-charcoal-deep">
              <Logo />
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
              {NAV_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <a
                    href={`${linkPrefix}${category.href}`}
                    onClick={closeMobile}
                    className="flex min-h-14 items-center justify-between border-b border-hairline-warm py-3 text-[28px] leading-none tracking-[-0.02em] text-charcoal-deep transition-colors duration-150 ease-standard hover:text-sage"
                  >
                    {category.label}
                    <ArrowIcon className="size-5 text-sage" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto grid gap-3 pt-10">
            <a
              href={`${linkPrefix}#footer`}
              data-join-modal
              onClick={closeMobile}
              className="btn btn-dark w-full"
            >
              Join early access
              <ArrowIcon />
            </a>
            <a
              href={`${linkPrefix}#footer`}
              data-join-modal
              onClick={closeMobile}
              className="btn btn-quiet w-full"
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
