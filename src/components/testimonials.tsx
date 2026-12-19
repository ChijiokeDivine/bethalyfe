"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import {
  TESTIMONIAL_AVATARS,
  TESTIMONIALS,
  type Testimonial,
} from "@/lib/content";
import { cn } from "@/lib/utils";
import { Dialog } from "./ui";

function PlayBadge() {
  return (
    <span
      aria-hidden="true"
      className="absolute inset-0 m-auto flex size-12 items-center justify-center rounded-full border-2 border-white/90 bg-white/10 text-white backdrop-blur-[2px] transition-[background-color,scale] duration-200 ease-out group-hover:scale-105 group-hover:bg-white/25"
    >
      <svg viewBox="0 0 24 24" className="ml-0.5 size-5 fill-current">
        <path d="M8 5.5v13l11-6.5-11-6.5Z" />
      </svg>
    </span>
  );
}

function Tile({
  testimonial,
  onOpen,
}: {
  testimonial: Testimonial;
  onOpen: (t: Testimonial) => void;
}) {
  const isLarge = testimonial.size === "lg";
  return (
    <button
      type="button"
      onClick={() => onOpen(testimonial)}
      aria-haspopup="dialog"
      aria-label={`Play video testimonial from ${testimonial.name}, ${testimonial.location}`}
      className={cn(
        "group relative block w-full overflow-hidden rounded-[10px] bg-cream-2",
        isLarge ? "aspect-[338/508]" : "aspect-[221/332]",
      )}
    >
      <Image
        src={testimonial.image}
        alt=""
        fill
        sizes="(min-width: 1024px) 338px, 58vw"
        className="object-cover transition-transform duration-500 ease-out-expo group-hover:scale-[1.04]"
      />
      {isLarge ? <PlayBadge /> : null}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-scrim/55 to-transparent opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 bottom-3 translate-y-1 text-left text-[13px] leading-tight font-medium text-white opacity-0 transition-[opacity,translate] duration-200 ease-out group-hover:translate-y-0 group-hover:opacity-100"
      >
        {testimonial.name} · {testimonial.location}
      </span>
    </button>
  );
}

export function Testimonials() {
  const [active, setActive] = useState<Testimonial | null>(null);
  const close = useCallback(() => setActive(null), []);

  const leftSmall = TESTIMONIALS.find((t) => t.slot === "left-sm")!;
  const leftLarge = TESTIMONIALS.find((t) => t.slot === "left-lg")!;
  const rightLarge = TESTIMONIALS.find((t) => t.slot === "right-lg")!;
  const rightSmall = TESTIMONIALS.find((t) => t.slot === "right-sm")!;

  return (
    <section
      id="stories"
      aria-labelledby="stories-title"
      className="bg-cream"
    >
      <div className="shell py-16 lg:pt-0 lg:pb-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-6">
          <h2
            id="stories-title"
            className="type-sub text-charcoal-deep lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:pt-[86px]"
          >
            Trusted by{" "}
            <span
              aria-hidden="true"
              className="mr-1 inline-flex translate-y-[-4px] items-center align-middle"
            >
              {TESTIMONIAL_AVATARS.map((avatar, i) => (
                <span
                  key={avatar.src}
                  className={cn(
                    "relative size-9 overflow-hidden rounded-[5px] shadow-sm ring-2 ring-cream sm:size-11",
                    i > 0 && "-ml-2.5",
                  )}
                  style={{
                    rotate: `${(i - 1) * 7}deg`,
                    zIndex: i === 1 ? 2 : 1,
                  }}
                >
                  <Image
                    src={avatar.src}
                    alt=""
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </span>
              ))}
            </span>
            <br className="hidden lg:block" /> thousands of customers
            <br className="hidden lg:block" /> nationwide
          </h2>

          {/* Left pair: tall portrait + short portrait, bottom aligned */}
          <div className="flex items-end gap-4 lg:col-span-6 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-start">
            <div className="w-[34%] shrink-0 lg:w-[221px]">
              <Tile testimonial={leftSmall} onOpen={setActive} />
            </div>
            <div className="w-[58%] lg:w-[338px]">
              <Tile testimonial={leftLarge} onOpen={setActive} />
            </div>
          </div>

          {/* Right pair under the heading */}
          <div className="flex items-start gap-4 lg:col-span-6 lg:col-start-7 lg:row-start-2 lg:mt-20">
            <div className="w-[58%] lg:w-[338px]">
              <Tile testimonial={rightLarge} onOpen={setActive} />
            </div>
            <div className="w-[34%] shrink-0 lg:w-[221px]">
              <Tile testimonial={rightSmall} onOpen={setActive} />
            </div>
          </div>
        </div>
      </div>

      {/* Testimonial player */}
      <Dialog
        open={active !== null}
        onClose={close}
        labelledBy="testimonial-dialog-title"
        className="w-[min(860px,calc(100vw-32px))]"
      >
        {active ? (
          <div className="relative grid max-h-[min(680px,calc(100dvh-32px))] overflow-y-auto rounded-[10px] bg-cream text-charcoal-deep md:grid-cols-[304px_1fr]">
            <button
              type="button"
              aria-label="Close testimonial"
              onClick={close}
              className="absolute top-3 right-3 z-10 flex size-10 items-center justify-center rounded-full bg-cream/90 text-charcoal-deep shadow-sm backdrop-blur-sm transition-colors duration-150 ease-standard hover:bg-white"
            >
              <X aria-hidden="true" className="size-5" strokeWidth={1.6} />
            </button>
            <video
              key={active.video}
              className="h-[280px] w-full bg-charcoal object-cover md:h-[540px] md:w-[304px]"
              src={active.video}
              poster={active.image}
              controls
              autoPlay
              playsInline
              preload="metadata"
            />
            <div className="flex flex-col p-6 md:p-9">
              <p className="type-eyebrow text-sage">Customer story</p>
              <h2
                id="testimonial-dialog-title"
                className="mt-3 text-[26px] leading-[1.1] font-normal tracking-[-0.02em] text-charcoal-deep"
              >
                {active.name}
                <span className="block text-[16px] tracking-normal text-ink-muted">
                  {active.location}
                </span>
              </h2>
              <div className="mt-5 border-t border-dotted border-charcoal-deep/45" />
              <blockquote className="mt-5 text-[19px] leading-[1.45] text-ink-warm">
                &ldquo;{active.quote}&rdquo;
              </blockquote>
              <p className="mt-5 text-[13px] leading-[1.5] text-ink-muted">
                Individual results vary. This patient was prescribed treatment
                after a review by a licensed provider.
              </p>
              <button
                type="button"
                onClick={close}
                className="btn btn-dark mt-auto self-start max-md:mt-6"
              >
                Close
              </button>
            </div>
          </div>
        ) : null}
      </Dialog>
    </section>
  );
}
