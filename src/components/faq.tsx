"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-cream">
      <div className="shell pt-8 pb-10 lg:pt-12 lg:pb-6">
        <h2
          id="faq-title"
          className="type-sub max-w-[440px] text-charcoal-deep lg:ml-[104px]"
        >
          Frequently asked questions
        </h2>

        <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-x-6">
          {/* Supporting copy + pills image */}
          <div className="lg:col-span-3 lg:col-start-3">
            <p className="max-w-[310px] text-[20px] leading-[1.3] font-normal tracking-[-0.01em] text-charcoal-deep">
              Find answers to common questions about our medication
              subscriptions and medical review process.
            </p>
            <Image
              src="/images/faq-pills.avif"
              alt="Green Good Life tablets floating on a cream background"
              width={500}
              height={478}
              sizes="(min-width: 1024px) 400px, 320px"
              className="mx-auto mt-8 h-auto w-full max-w-[400px] object-contain lg:mt-12 lg:mr-auto lg:ml-[-64px]"
            />
          </div>

          {/* Accordion */}
          <div className="lg:col-span-4 lg:col-start-7">
            <div className="border-t border-dotted border-charcoal-deep/40">
              {FAQS.map((item, index) => {
                const isOpen = open === index;
                const triggerId = `faq-trigger-${index}`;
                const panelId = `faq-panel-${index}`;
                return (
                  <div
                    key={item.q}
                    className="border-b border-dotted border-charcoal-deep/40"
                  >
                    <h3>
                      <button
                        type="button"
                        id={triggerId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpen(isOpen ? null : index)}
                        className="flex min-h-[58px] w-full items-center justify-between gap-6 py-4 text-left text-[16px] leading-[1.3] font-medium text-charcoal-deep transition-colors duration-150 ease-standard hover:text-sage"
                      >
                        {item.q}
                        <ChevronDown
                          aria-hidden="true"
                          strokeWidth={1.6}
                          className={cn(
                            "size-4 shrink-0 transition-transform duration-200 ease-out",
                            isOpen && "rotate-180",
                          )}
                        />
                      </button>
                    </h3>
                    {isOpen ? (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        className="max-w-[470px] pr-6 pb-5 text-[15.5px] leading-[1.55] text-ink-warm duration-200 ease-out animate-in fade-in-0 slide-in-from-top-1"
                      >
                        {item.a}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
