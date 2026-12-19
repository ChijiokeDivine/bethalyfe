"use client";

import { useState, type FormEvent } from "react";
import { ArrowIcon } from "./ui";

export function NewsletterForm() {
  const [done, setDone] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setDone(true);
    form.reset();
  };

  return (
    <form onSubmit={onSubmit} className="w-full max-w-[470px]">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex items-center gap-3 border-b border-white/75">
        <input
          id="newsletter-email"
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="Email for early access"
          aria-describedby="newsletter-status"
          onChange={() => {
            if (done) setDone(false);
          }}
          className="h-12 min-w-0 flex-1 bg-transparent text-[18px] text-white outline-none placeholder:text-white/60 focus-visible:rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
        />
        <button
          type="submit"
          className="inline-flex h-12 shrink-0 items-center gap-2 rounded-[2px] pl-2 text-[18px] leading-none font-medium text-white transition-colors duration-150 ease-standard hover:text-sage-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
        >
          <ArrowIcon className="size-4" />
          Join list
        </button>
      </div>
      <p
        id="newsletter-status"
        role="status"
        aria-live="polite"
        className="mt-2.5 min-h-5 text-[13px] leading-5 text-sage-soft"
      >
        {done ? "Thank you — you're on the list for early-access news." : ""}
      </p>
    </form>
  );
}
