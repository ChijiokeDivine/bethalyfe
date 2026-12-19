"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* Brand mark — Fraunces Bold wordmark                                         */
/* -------------------------------------------------------------------------- */

export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "font-logo text-[24px] leading-none font-bold tracking-[-0.01em]",
        className,
      )}
    >
      Good Life
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* Icons                                                                       */
/* -------------------------------------------------------------------------- */

/** Hooked arrow used on every CTA and text link in the reference */
export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={cn("size-4 shrink-0", className)}
    >
      <path
        d="M2.5 3.75v4.9h10.75M9.6 5.1l3.65 3.55-3.65 3.55"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Prescription mark rendered as a superscript after a product name */
export function Rx() {
  return (
    <sup className="ml-0.5 align-super font-sans text-[0.55em] font-medium tracking-normal">
      Rx
    </sup>
  );
}

/* -------------------------------------------------------------------------- */
/* Native dialog wrapper — focus trap, Escape, backdrop click free             */
/* -------------------------------------------------------------------------- */

type DialogProps = {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  className?: string;
  children: ReactNode;
};

export function Dialog({
  open,
  onClose,
  labelledBy,
  className,
  children,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const handleCancel = (event: Event) => {
      event.preventDefault();
      onClose();
    };
    const handleClick = (event: MouseEvent) => {
      // Clicking the backdrop targets the <dialog> element itself
      if (event.target === dialog) onClose();
    };
    dialog.addEventListener("cancel", handleCancel);
    dialog.addEventListener("click", handleClick);
    return () => {
      dialog.removeEventListener("cancel", handleCancel);
      dialog.removeEventListener("click", handleClick);
    };
  }, [onClose]);

  return (
    <dialog
      ref={ref}
      className={cn("modal", className)}
      aria-labelledby={labelledBy}
    >
      {open ? children : null}
    </dialog>
  );
}

/* -------------------------------------------------------------------------- */
/* Social glyphs (inline so we don't depend on brand-icon exports)             */
/* -------------------------------------------------------------------------- */

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={cn("size-4", className)}
    >
      <rect
        x="3"
        y="3"
        width="14"
        height="14"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="10" cy="10" r="3.2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="14.1" cy="5.9" r="0.9" fill="currentColor" />
    </svg>
  );
}

export function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={cn("size-4", className)}
    >
      <path
        d="M11.6 17.5v-6.2h2.1l.3-2.4h-2.4V7.35c0-.7.2-1.17 1.2-1.17h1.28V4.04A17 17 0 0 0 12.2 3.9c-1.87 0-3.15 1.14-3.15 3.24v1.76H7v2.4h2.05v6.2h2.55Z"
        fill="currentColor"
      />
    </svg>
  );
}
