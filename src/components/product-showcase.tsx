"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import {
  SAFETY_COPY,
  type Product,
} from "@/lib/content";
import { cn } from "@/lib/utils";
import { ArrowIcon, Dialog, Rx } from "./ui";

type ShowcaseProps = {
  id: string;
  index: string;
  title: string;
  /** "dark" = white text on a deep media scrim; "light" = charcoal on a light wash */
  tone: "dark" | "light";
  accent: "sage" | "clay";
  background: string;
  description: string;
  products: Product[];
  subLead: string;
  subAccent: string;
  subCopy: string;
  exploreLabel: string;
};

function accentText(accent: ShowcaseProps["accent"]) {
  return accent === "sage" ? "text-sage" : "text-clay";
}

function accentButton(accent: ShowcaseProps["accent"]) {
  return accent === "sage" ? "btn-sage" : "btn-clay";
}

export function ProductShowcase({
  id,
  index,
  title,
  tone,
  accent,
  background,
  description,
  products,
  subLead,
  subAccent,
  subCopy,
  exploreLabel,
}: ShowcaseProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [safetyProduct, setSafetyProduct] = useState<Product | null>(null);

  const sync = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

  useEffect(() => {
    sync();
    const el = scrollerRef.current;
    if (!el) return;
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    window.addEventListener("resize", sync);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", sync);
    };
  }, [sync]);

  const scrollByCard = (direction: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.getBoundingClientRect().width + 16 : 353;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * step, behavior: reduce ? "auto" : "smooth" });
  };

  const closeSafety = useCallback(() => setSafetyProduct(null), []);

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="bg-cream">
      {/* Media panel */}
      <div
        className={cn(
          "relative mx-4 overflow-hidden rounded-[10px]",
          tone === "dark" ? "on-dark text-white" : "text-charcoal-deep",
        )}
      >
        <Image
          src={background}
          alt=""
          fill
          sizes="(min-width: 1440px) 1408px, 100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-0",
            tone === "dark" ? "panel-scrim" : "panel-scrim-light",
          )}
        />

        <div className="relative z-10 pt-11 pb-10 md:pt-[52px] md:pb-12">
          <div className="px-6 md:px-14">
            <h2
              id={`${id}-title`}
              className={cn(
                "type-mega",
                tone === "dark" ? "text-white" : "text-charcoal-deep",
              )}
            >
              {title}
            </h2>
            <div className="mt-7 max-w-[400px] md:mt-14">
              <p
                className={cn(
                  "type-eyebrow",
                  tone === "dark" ? "text-white/85" : "text-ink-warm",
                )}
              >
                {index}
              </p>
              <p className="type-lead mt-4 md:mt-6">{description}</p>
            </div>
          </div>

          {/* Slider track — bleeds to the panel edge so the next card peeks in */}
          <div
            ref={scrollerRef}
            id={`${id}-scroller`}
            role="group"
            aria-label={`${title} treatments`}
            tabIndex={0}
            onScroll={sync}
            className="no-scrollbar mt-9 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth scroll-pl-5 px-5 pt-1 pb-1 focus-visible:outline-offset-[-2px] md:mt-[84px] md:scroll-pl-2.5 md:px-2.5"
          >
            {products.map((product) => (
              <article
                key={product.name}
                data-card
                className="flex w-[min(337px,82vw)] shrink-0 snap-start flex-col"
              >
                <div className="flex flex-1 flex-col rounded-[10px] bg-cream p-5 text-charcoal-deep shadow-[0_2px_10px_rgb(18_14_9/0.10)]">
                  <div className="min-h-[84px]">
                    <h3 className="type-card-title">
                      {product.name}
                      {product.rx ? <Rx /> : null}
                    </h3>
                    <p
                      className={cn(
                        "mt-2.5 font-mono text-[10px] leading-[1.4] tracking-[0.09em] uppercase",
                        accentText(accent),
                      )}
                    >
                      {product.tag}
                    </p>
                  </div>

                  <div className="relative mx-auto aspect-[287/196] w-full max-w-[287px]">
                    <Image
                      src={product.image}
                      alt={product.alt}
                      fill
                      sizes="287px"
                      className="object-contain mix-blend-multiply"
                    />
                  </div>

                  <div className="mt-3 border-t border-dotted border-charcoal/35 pt-3">
                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href="#footer"
                        className={cn("btn h-11 px-2 text-[15px]", accentButton(accent))}
                      >
                        Get started
                      </a>
                      <button
                        type="button"
                        onClick={() => setSafetyProduct(product)}
                        aria-haspopup="dialog"
                        className="btn btn-quiet h-11 px-2 text-[15px]"
                      >
                        <ArrowIcon className="size-3.5" />
                        Learn more
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSafetyProduct(product)}
                  aria-haspopup="dialog"
                  className="mx-auto mt-3 inline-flex h-7 items-center rounded-[2px] bg-charcoal/65 px-2.5 font-mono text-[9.5px] leading-none tracking-[0.07em] text-white uppercase backdrop-blur-sm transition-colors duration-150 ease-standard hover:bg-charcoal/90 md:text-[10px]"
                >
                  Important safety information
                  <span className="sr-only"> for {product.name}</span>
                </button>
              </article>
            ))}
          </div>

          {/* Slider controls */}
          <div className="mt-7 flex items-center justify-center gap-0.5">
            <button
              type="button"
              aria-label="Previous treatments"
              aria-controls={`${id}-scroller`}
              onClick={() => scrollByCard(-1)}
              disabled={!canPrev}
              className={cn(
                "flex size-12 items-center justify-center rounded-[3px] transition-[background-color,color,scale] duration-150 ease-standard active:scale-[0.96] disabled:pointer-events-none disabled:opacity-45",
                tone === "dark"
                  ? "bg-white/20 text-white backdrop-blur-sm hover:bg-white/35"
                  : "bg-charcoal/75 text-white backdrop-blur-sm hover:bg-charcoal",
              )}
            >
              <ArrowLeft aria-hidden="true" className="size-4" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              aria-label="Next treatments"
              aria-controls={`${id}-scroller`}
              onClick={() => scrollByCard(1)}
              disabled={!canNext}
              className={cn(
                "flex size-12 items-center justify-center rounded-[3px] transition-[background-color,color,scale] duration-150 ease-standard active:scale-[0.96] disabled:pointer-events-none",
                "bg-white text-charcoal-deep hover:bg-cream-2",
                tone === "light" && "bg-cream text-charcoal-deep hover:bg-white",
                !canNext && "opacity-55",
              )}
            >
              <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </div>

      {/* Editorial follow-up */}
      <div className="shell grid gap-8 pt-10 pb-20 lg:grid-cols-12 lg:gap-x-6 lg:pt-10 lg:pb-28">
        <h3 className="type-sub lg:col-span-6">
          <span className="block text-charcoal-deep">{subLead}</span>
          <span
            className={cn(
              "block",
              accent === "sage" ? "text-sage" : "text-clay-bright",
            )}
          >
            {subAccent}
          </span>
        </h3>
        <div className="lg:col-span-5 lg:col-start-7">
          <p className="max-w-[376px] text-body-lg leading-[1.38] text-ink-warm">
            {subCopy}
          </p>
          <a
            href={`#${id}-scroller`}
            className="group mt-9 flex max-w-[345px] items-center gap-2 border-b border-dotted border-charcoal-deep/50 pb-3 text-[16px] leading-none font-medium text-charcoal-deep transition-colors duration-150 ease-standard hover:text-sage"
          >
            <ArrowIcon className="size-3.5 transition-transform duration-150 ease-out group-hover:translate-x-0.5" />
            {exploreLabel}
          </a>
          <div>
            <a href="#footer" className="btn btn-dark mt-5">
              Get started today
            </a>
          </div>
        </div>
      </div>

      {/* Safety information dialog */}
      <Dialog
        open={safetyProduct !== null}
        onClose={closeSafety}
        labelledBy="safety-dialog-title"
        className="w-[min(560px,calc(100vw-32px))]"
      >
        {safetyProduct ? (
          <div className="relative max-h-[min(720px,calc(100dvh-32px))] overflow-y-auto rounded-[10px] bg-cream p-6 text-charcoal-deep md:p-8">
            <button
              type="button"
              aria-label="Close safety information"
              onClick={closeSafety}
              className="absolute top-4 right-4 flex size-10 items-center justify-center rounded-full text-charcoal-deep/70 transition-colors duration-150 ease-standard hover:bg-cream-2 hover:text-charcoal-deep"
            >
              <X aria-hidden="true" className="size-5" strokeWidth={1.6} />
            </button>
            <p className="type-eyebrow text-sage">Important safety information</p>
            <h2
              id="safety-dialog-title"
              className="mt-2 max-w-[85%] text-[26px] leading-[1.1] font-normal tracking-[-0.02em] text-charcoal-deep"
            >
              {safetyProduct.name}
              {safetyProduct.rx ? <Rx /> : null}
            </h2>
            <p className="mt-2 font-mono text-[11px] tracking-[0.08em] text-clay uppercase">
              {safetyProduct.tag}
            </p>
            <div className="mt-5 border-t border-dotted border-charcoal-deep/45" />
            <div className="mt-5 grid gap-5">
              {SAFETY_COPY.map((block) => (
                <div key={block.heading}>
                  <h3 className="text-[15px] leading-[1.3] font-medium text-charcoal-deep">
                    {block.heading}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-[1.5] text-ink-warm">
                    {block.body}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-[13px] leading-[1.5] text-ink-muted">
              This summary is not a substitute for the medication guide or
              advice from your licensed provider.
            </p>
            <button
              type="button"
              onClick={closeSafety}
              className="btn btn-dark mt-6"
            >
              Close
            </button>
          </div>
        ) : null}
      </Dialog>
    </section>
  );
}
