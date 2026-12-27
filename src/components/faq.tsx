"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-cream">
      <div className="shell flex min-h-[560px] flex-col justify-center pt-16 pb-20 lg:min-h-[680px] lg:pt-24 lg:pb-28">
        <h2
          id="faq-title"
          className="type-sub mx-auto max-w-[440px] text-center text-charcoal-deep"
        >
          Questions, answered plainly
        </h2>

        <div className="mx-auto mt-10 w-full max-w-[560px] lg:mt-14">
          {/* Accordion */}
          <div>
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
                        className="flex min-h-[64px] w-full items-center justify-between gap-6 py-5 text-left text-[16px] leading-[1.3] font-medium text-charcoal-deep transition-colors duration-150 ease-standard hover:text-sage"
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
                        className="max-w-[470px] pr-6 pb-6 text-[15.5px] leading-[1.55] text-ink-warm duration-200 ease-out animate-in fade-in-0 slide-in-from-top-1"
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
