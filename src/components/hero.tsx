"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import Image from "next/image";
import { Pause, Play, X } from "lucide-react";
import { ArrowIcon, Rx } from "./ui";

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const mql = window.matchMedia(MOTION_QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}
const getReducedMotion = () => window.matchMedia(MOTION_QUERY).matches;
const getServerReducedMotion = () => false;

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  /** Tracks whether playback should resume when the hero scrolls back into view */
  const wantsPlayRef = useRef(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [cardVisible, setCardVisible] = useState(true);
  const reduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getServerReducedMotion,
  );

  // Autoplay only when motion is welcome; the poster stands in otherwise
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reduceMotion) {
      video.pause();
      return;
    }
    if (wantsPlayRef.current) video.play().catch(() => undefined);
  }, [reduceMotion]);

  // Pause the loop while the hero is offscreen (saves battery, one ambient loop)
  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          video.pause();
        } else if (wantsPlayRef.current && !reduceMotion && video.paused) {
          video.play().catch(() => undefined);
        }
      },
      { threshold: 0.05 },
    );
    io.observe(section);
    return () => io.disconnect();
  }, [reduceMotion]);

  const togglePlayback = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      wantsPlayRef.current = true;
      video.play().catch(() => undefined);
    } else {
      wantsPlayRef.current = false;
      video.pause();
    }
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="on-dark relative z-10 h-[100svh] max-h-[980px] min-h-[680px] w-full overflow-hidden bg-charcoal text-white"
    >
      {/* Ambient background — the single looping medium on the page */}
      <div className="hero-media absolute inset-0">
        <video
          ref={videoRef}
          className="absolute inset-0 size-full object-cover"
          poster="/images/hero-poster.jpg"
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        <div className="hero-scrim absolute inset-0" aria-hidden="true" />
      </div>

      {/* Headline + primary action */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-5 pt-[67px] pb-20 text-center">
        <h1
          id="hero-title"
          className="hero-enter type-hero max-w-[790px] text-balance text-white"
        >
          We&rsquo;re simplifying the
          <br className="hidden sm:block" /> path to the Good Life
        </h1>
        <a
          href="#weight-loss"
          className="btn btn-dark hero-enter mt-5 h-[45px] ring-1 ring-white/20"
          style={{ "--enter-delay": "120ms" } as CSSProperties}
        >
          <ArrowIcon />
          Find your treatment
        </a>
      </div>

      {/* Pause / play for the ambient video */}
      <button
        type="button"
        onClick={togglePlayback}
        aria-label={isPlaying ? "Pause background video" : "Play background video"}
        aria-pressed={!isPlaying}
        className="absolute right-4 bottom-4 z-20 flex size-11 items-center justify-center rounded-full border border-white/35 bg-scrim/35 text-white backdrop-blur-md transition-colors duration-150 ease-standard hover:bg-scrim/60 md:right-6 md:bottom-6"
      >
        {isPlaying ? (
          <Pause aria-hidden="true" className="size-4 fill-current" />
        ) : (
          <Play aria-hidden="true" className="size-4 translate-x-px fill-current" />
        )}
      </button>

      {/* Featured treatment card */}
      {cardVisible ? (
        <aside
          aria-label="Most popular treatment"
          className="hero-card-enter absolute bottom-6 left-4 z-20 hidden w-[510px] overflow-hidden rounded-[10px] bg-cream text-charcoal-deep shadow-lg md:block"
        >
          <div className="grid grid-cols-[182px_1fr]">
            <div className="relative min-h-[160px] overflow-hidden bg-cream">
              <span className="absolute top-2.5 left-2.5 z-10 rounded-full bg-cream px-3 py-1 text-[12px] leading-4 font-medium text-charcoal-deep shadow-sm ring-1 ring-charcoal/10">
                Most Popular
              </span>
              <Image
                src="/images/hero-feature-product.webp"
                alt="Compounded Tirzepatide injection vial"
                fill
                sizes="182px"
                className="object-cover mix-blend-multiply"
              />
            </div>
            <div className="flex flex-col py-5 pr-8 pl-3">
              <p className="type-eyebrow text-sage">Weight Loss</p>
              <p className="mt-1.5 text-[20.5px] leading-[1.15] font-normal tracking-[-0.014em] whitespace-nowrap">
                Compounded Tirzepatide
                <Rx />
              </p>
              <div
                className="mt-4 border-t border-dotted border-charcoal/30"
                aria-hidden="true"
              />
              <div className="mt-3 flex items-center gap-2">
                <a
                  href="#weight-loss"
                  className="group inline-flex h-11 flex-1 items-center justify-center gap-1.5 text-[15px] font-medium text-charcoal-deep transition-colors duration-150 ease-standard hover:text-sage"
                >
                  <ArrowIcon className="size-3.5 transition-transform duration-150 ease-out group-hover:translate-x-0.5" />
                  Learn more
                </a>
                <a
                  href="#weight-loss"
                  className="btn btn-sage h-11 min-w-[132px] px-5"
                >
                  Get started
                </a>
              </div>
            </div>
          </div>
          <button
            type="button"
            aria-label="Dismiss featured treatment"
            onClick={() => setCardVisible(false)}
            className="absolute top-2 right-2 flex size-8 items-center justify-center rounded-full text-charcoal-deep/65 transition-colors duration-150 ease-standard hover:bg-charcoal/10 hover:text-charcoal-deep"
          >
            <X aria-hidden="true" className="size-4" strokeWidth={1.6} />
          </button>
        </aside>
      ) : null}
    </section>
  );
}
