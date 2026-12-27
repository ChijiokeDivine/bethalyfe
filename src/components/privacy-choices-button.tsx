"use client";

import { OPEN_COOKIE_BANNER_EVENT } from "./cookie-banner";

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

export function PrivacyChoicesButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_BANNER_EVENT))}
      className="inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-medium text-charcoal-deep transition-colors duration-150 ease-standard hover:text-sage"
    >
      <PrivacyChoicesIcon />
      Your privacy choices
    </button>
  );
}
