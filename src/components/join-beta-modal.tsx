"use client";

import { useEffect, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { Dialog } from "./ui";

/** Any element with this attribute opens the join / early-access dialog. */
export const JOIN_MODAL_ATTRIBUTE = "data-join-modal";

export function JoinBetaModal() {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);

  // One delegated listener covers every CTA across the page, including
  // server-rendered sections that can't hold modal state themselves.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const target =
        event.target instanceof Element
          ? event.target.closest<HTMLElement>(`[${JOIN_MODAL_ATTRIBUTE}]`)
          : null;
      if (!target) return;
      event.preventDefault();
      setDone(false);
      setOpen(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const close = () => setOpen(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setDone(true);
  };

  return (
    <Dialog
      open={open}
      onClose={close}
      labelledBy="join-dialog-title"
      className="w-[min(460px,calc(100vw-32px))]"
    >
      <div className="relative rounded-[10px] bg-cream p-6 text-charcoal-deep shadow-xl md:p-9">
        <button
          type="button"
          aria-label="Close dialog"
          onClick={close}
          className="absolute top-3 right-3 flex size-10 items-center justify-center rounded-full text-charcoal-deep/65 transition-colors duration-150 ease-standard hover:bg-cream-2 hover:text-charcoal-deep"
        >
          <X aria-hidden="true" className="size-5" strokeWidth={1.6} />
        </button>

        {done ? (
          <div role="status" aria-live="polite" className="py-4">
            <p className="type-eyebrow text-sage">Early access</p>
            <h2
              id="join-dialog-title"
              className="mt-3 text-[clamp(1.75rem,1.3rem+1.3vw,2.25rem)] leading-[1.05] font-normal tracking-[-0.02em] text-charcoal-deep"
            >
              You&rsquo;re on the list.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.5] text-ink-warm">
              We&rsquo;ll email you when the next slots open.
            </p>
            <button type="button" onClick={close} className="btn btn-dark mt-8">
              Close
            </button>
          </div>
        ) : (
          <>
            <p className="type-eyebrow text-sage">Early access</p>
            <h2
              id="join-dialog-title"
              className="mt-3 text-[clamp(1.75rem,1.3rem+1.3vw,2.25rem)] leading-[1.05] font-normal tracking-[-0.02em] text-charcoal-deep"
            >
              Join the beta list
            </h2>
            <p className="mt-3 max-w-[320px] text-[15px] leading-[1.5] text-ink-warm">
              Be first in line when booking opens. One email, no noise.
            </p>

            <form onSubmit={onSubmit} className="mt-7">
              <label
                htmlFor="join-email"
                className="font-mono text-[10px] tracking-[0.09em] text-ink-muted uppercase"
              >
                Email address
              </label>
              <input
                id="join-email"
                type="email"
                name="email"
                required
                autoFocus
                autoComplete="email"
                placeholder="you@example.com"
                className="mt-2 h-12 w-full rounded-[3px] border border-charcoal/20 bg-cream-2 px-4 text-[15px] text-charcoal-deep outline-none transition-colors duration-150 placeholder:text-ink-muted/70 focus:border-sage"
              />
              <button
                type="submit"
                className="btn btn-sage mt-4 h-12 w-full"
              >
                Join beta list
              </button>
            </form>

            <p className="mt-4 text-[12.5px] leading-[1.5] text-ink-muted">
              No spam, unsubscribe anytime. Read our{" "}
              <a
                href="/privacy"
                className="underline decoration-ink-muted/50 underline-offset-2 transition-colors duration-150 ease-standard hover:text-charcoal-deep"
              >
                Privacy notice
              </a>
              .
            </p>
          </>
        )}
      </div>
    </Dialog>
  );
}
