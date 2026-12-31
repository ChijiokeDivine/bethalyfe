"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import { Pause, Play } from "lucide-react";
import { ArrowIcon } from "./ui";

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
          <source src="/videos/8375456-hd_2048_1080_25fps.mp4" type="video/mp4" />
        </video>
        <div className="hero-scrim absolute inset-0" aria-hidden="true" />
      </div>

      {/* Headline + primary action */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-5 pt-[67px] pb-20 text-center">
        <h1
          id="hero-title"
          className="hero-enter type-hero max-w-[790px] text-balance text-white"
        >
          A doctor on video.
          <br className="hidden sm:block" /> No waiting room.
        </h1>
        <a
          href="#footer"
          data-join-modal
          className="btn btn-sage hero-enter mt-5 h-[45px] ring-1 ring-white/20"
          style={{ "--enter-delay": "120ms" } as CSSProperties}
        >
          <ArrowIcon />
          Join early access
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

    </section>
  );
}
