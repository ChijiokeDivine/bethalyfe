"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Pause, Play, X } from "lucide-react";
import {
  TESTIMONIAL_AVATARS,
  TESTIMONIALS,
  type Testimonial,
} from "@/lib/content";
import { cn } from "@/lib/utils";
import { Dialog } from "./ui";

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";
/** Auto-scroll speed in px per millisecond */
const SCROLL_SPEED = 0.04;

function subscribeReducedMotion(onChange: () => void) {
  const mql = window.matchMedia(MOTION_QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}
const getReducedMotion = () => window.matchMedia(MOTION_QUERY).matches;
const getServerReducedMotion = () => false;

function PlayBadge() {
  return (
    <span
      aria-hidden="true"
      className="absolute inset-0 m-auto flex size-11 items-center justify-center rounded-full border-2 border-white/90 bg-white/10 text-white backdrop-blur-[2px] transition-[background-color,scale] duration-200 ease-out group-hover:scale-105 group-hover:bg-white/25 sm:size-12"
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
  tabIndex,
}: {
  testimonial: Testimonial;
  onOpen: (t: Testimonial) => void;
  tabIndex?: number;
}) {
  const isLarge = testimonial.size === "lg";
  return (
    <button
      type="button"
      data-card={testimonial.size}
      onClick={() => onOpen(testimonial)}
      tabIndex={tabIndex}
      aria-haspopup="dialog"
      aria-label={`Play video for ${testimonial.name}, ${testimonial.location}`}
      className={cn(
        "group relative block shrink-0 overflow-hidden rounded-[10px] bg-cream-2 text-left shadow-[0_2px_14px_rgb(18_14_9/0.08)]",
        isLarge
          ? "aspect-[338/508] w-[260px] sm:w-[310px] lg:w-[350px]"
          : "aspect-[221/332] w-[190px] sm:w-[225px] lg:w-[255px]",
      )}
    >
      <Image
        src={testimonial.image}
        alt=""
        fill
        sizes="(min-width: 1024px) 350px, (min-width: 640px) 310px, 260px"
        className="object-cover transition-transform duration-500 ease-out-expo group-hover:scale-[1.04]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-scrim/75 via-scrim/10 to-transparent"
      />
      <PlayBadge />
      <span className="pointer-events-none absolute inset-x-4 bottom-4 block">
        <span className="block font-mono text-[10px] tracking-[0.09em] text-white/80 uppercase">
          {testimonial.location}
        </span>
        <span className="mt-1 block text-[15px] leading-[1.2] font-medium text-white">
          {testimonial.name}
        </span>
      </span>
    </button>
  );
}

export function Testimonials() {
  const [active, setActive] = useState<Testimonial | null>(null);
  const [paused, setPaused] = useState(false);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const hoverRef = useRef(false);
  const focusRef = useRef(false);
  const dragRef = useRef(false);
  const visibleRef = useRef(true);
  const reduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getServerReducedMotion,
  );
  const close = useCallback(() => setActive(null), []);

  // Continuous, seamless marquee: nudge scrollLeft each frame and wrap at half
  // the track (the list is rendered twice) so the loop never visibly jumps.
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 },
    );
    observer.observe(el);

    let frame = 0;
    let last = performance.now();
    let carry = 0;

    const tick = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;

      const half = el.scrollWidth / 2;
      if (half > 0) {
        if (el.scrollLeft >= half) el.scrollLeft -= half;
        else if (el.scrollLeft < 0) el.scrollLeft += half;

        const canPlay =
          !paused &&
          active === null &&
          !reduceMotion &&
          visibleRef.current &&
          !hoverRef.current &&
          !focusRef.current &&
          !dragRef.current;

        if (canPlay) {
          carry += dt * SCROLL_SPEED;
          const step = Math.floor(carry);
          if (step > 0) {
            carry -= step;
            el.scrollLeft += step;
          }
        }
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [paused, active, reduceMotion]);

  const nudge = (direction: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card =
      el.querySelector<HTMLElement>('[data-card="lg"]') ??
      el.querySelector<HTMLElement>("[data-card]");
    const gap = 20;
    const step = card ? card.getBoundingClientRect().width + gap : 320;
    el.scrollBy({
      left: direction * step,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const renderGroup = (duplicate: boolean) => (
    <div
      aria-hidden={duplicate || undefined}
      className="flex shrink-0 items-end gap-5 pr-5"
    >
      {TESTIMONIALS.map((testimonial) => (
        <Tile
          key={duplicate ? `${testimonial.id}-dup` : testimonial.id}
          testimonial={testimonial}
          onOpen={setActive}
          tabIndex={duplicate ? -1 : undefined}
        />
      ))}
    </div>
  );

  return (
    <section
      id="stories"
      aria-labelledby="stories-title"
      className="overflow-hidden bg-cream"
    >
      <div className="shell pt-24 pb-16 lg:pt-40 lg:pb-24">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <h2
            id="stories-title"
            className="type-sub max-w-[640px] text-charcoal-deep"
          >
            Designed around the{" "}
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
            <br className="hidden lg:block" /> patient, not the queue
            <br className="hidden lg:block" /> or the paperwork
          </h2>

          {/* Carousel controls */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => nudge(-1)}
              aria-label="Scroll testimonials left"
              aria-controls="stories-carousel"
              className="flex size-12 items-center justify-center rounded-[3px] bg-charcoal text-white transition-[background-color,scale] duration-150 ease-standard hover:bg-charcoal-deep active:scale-[0.96]"
            >
              <ArrowLeft aria-hidden="true" className="size-4" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={() => setPaused((value) => !value)}
              aria-label={
                paused
                  ? "Resume testimonials auto-scroll"
                  : "Pause testimonials auto-scroll"
              }
              aria-pressed={paused}
              className="flex size-12 items-center justify-center rounded-[3px] bg-sage text-white transition-[background-color,scale] duration-150 ease-standard hover:bg-sage-strong active:scale-[0.96]"
            >
              {paused ? (
                <Play aria-hidden="true" className="size-4 translate-x-px fill-current" />
              ) : (
                <Pause aria-hidden="true" className="size-4 fill-current" />
              )}
            </button>
            <button
              type="button"
              onClick={() => nudge(1)}
              aria-label="Scroll testimonials right"
              aria-controls="stories-carousel"
              className="flex size-12 items-center justify-center rounded-[3px] bg-charcoal text-white transition-[background-color,scale] duration-150 ease-standard hover:bg-charcoal-deep active:scale-[0.96]"
            >
              <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </div>

      {/* Auto-scrolling carousel — full-bleed, loops seamlessly */}
      <div className="relative pb-24 lg:pb-36">
        <div
          ref={scrollerRef}
          id="stories-carousel"
          role="group"
          aria-label="Safety rules video testimonials"
          tabIndex={0}
          onPointerEnter={() => {
            hoverRef.current = true;
          }}
          onPointerLeave={() => {
            hoverRef.current = false;
            dragRef.current = false;
          }}
          onPointerDown={() => {
            dragRef.current = true;
          }}
          onPointerUp={() => {
            dragRef.current = false;
          }}
          onPointerCancel={() => {
            dragRef.current = false;
          }}
          onFocus={() => {
            focusRef.current = true;
          }}
          onBlur={(event) => {
            if (
              !event.currentTarget.contains(event.relatedTarget as Node | null)
            ) {
              focusRef.current = false;
            }
          }}
          className="no-scrollbar flex w-full overflow-x-auto [mask-image:linear-gradient(to_right,transparent,black_24px,black_calc(100%_-_24px),transparent)] focus-visible:outline-offset-[-2px] md:[mask-image:linear-gradient(to_right,transparent,black_48px,black_calc(100%_-_48px),transparent)]"
        >
          <div className="flex w-max">
            {renderGroup(false)}
            {renderGroup(true)}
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
              <p className="type-eyebrow text-sage">How we work</p>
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
                These are the rules we design the service around, not patient
                results or outcome claims.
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
