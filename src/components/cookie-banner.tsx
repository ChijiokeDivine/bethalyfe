"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { X } from "lucide-react";
import { ArrowIcon } from "./ui";

const STORAGE_KEY = "betalyfe-cookie-consent";
export const OPEN_COOKIE_BANNER_EVENT = "betalyfe:open-cookie-banner";

type ConsentChoice = "all" | "essential";
type ConsentSnapshot = string | null | undefined;

function subscribeConsent(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

function getConsentSnapshot(): ConsentSnapshot {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    // Storage unavailable (private mode / blocked) — treat as no choice yet
    return null;
  }
}

// `undefined` marks the server/hydration pass, when storage can't be read yet.
function getServerConsentSnapshot(): ConsentSnapshot {
  return undefined;
}

export function CookieBanner() {
  const stored = useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    getServerConsentSnapshot,
  );
  const [reopened, setReopened] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const reopen = () => {
      setReopened(true);
      setDismissed(false);
    };
    window.addEventListener(OPEN_COOKIE_BANNER_EVENT, reopen);
    return () => window.removeEventListener(OPEN_COOKIE_BANNER_EVENT, reopen);
  }, []);

  const hydrated = stored !== undefined;
  const hasConsent = stored === "all" || stored === "essential";
  const visible = !dismissed && (reopened || (hydrated && !hasConsent));

  const choose = (choice: ConsentChoice) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Ignore write failures — the banner still closes for this session
    }
    setDismissed(true);
    setReopened(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie consent"
      className="fixed inset-x-4 bottom-4 z-[80] max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-[10px] bg-cream text-charcoal-deep shadow-[0_12px_40px_rgb(18_14_9/0.22)] motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-3 motion-safe:duration-300 sm:right-auto sm:w-[420px] md:bottom-6 md:left-6"
    >
      <div className="flex flex-col py-5 pr-12 pl-5">
        <p className="type-eyebrow text-sage">Cookies</p>
        <p className="mt-1.5 text-[20.5px] leading-[1.15] font-normal tracking-[-0.014em]">
          We use cookies
        </p>
        <p className="mt-2 text-[14px] leading-[1.45] text-ink-warm">
          We use essential cookies to keep BetaLyfe working, and optional
          cookies to understand how the service is used.
        </p>
        <div
          className="mt-4 border-t border-dotted border-charcoal/30"
          aria-hidden="true"
        />
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => choose("essential")}
            className="btn btn-quiet h-11 min-w-[128px] flex-1 px-4 text-[15px]"
          >
            Essential only
          </button>
          <button
            type="button"
            onClick={() => choose("all")}
            className="btn btn-sage h-11 min-w-[128px] flex-1 px-4 text-[15px]"
          >
            Accept all
          </button>
        </div>
        <a
          href="/privacy"
          className="group mt-3 inline-flex items-center gap-1.5 self-start text-[13.5px] font-medium text-charcoal-deep transition-colors duration-150 ease-standard hover:text-sage"
        >
          <ArrowIcon className="size-3.5 transition-transform duration-150 ease-out group-hover:translate-x-0.5" />
          Privacy notice
        </a>
      </div>
      <button
        type="button"
        aria-label="Close cookie notice and use essential cookies only"
        onClick={() => choose("essential")}
        className="absolute top-2 right-2 flex size-8 items-center justify-center rounded-full text-charcoal-deep/65 transition-colors duration-150 ease-standard hover:bg-charcoal/10 hover:text-charcoal-deep"
      >
        <X aria-hidden="true" className="size-4" strokeWidth={1.6} />
      </button>
    </aside>
  );
}
