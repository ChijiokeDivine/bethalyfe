import Image from "next/image";
import { ARTICLES, type Article } from "@/lib/content";
import { cn } from "@/lib/utils";
import { ArrowIcon } from "./ui";

const RATIO_CLASS: Record<Article["ratio"], string> = {
  portrait: "aspect-[338/417]",
  feature: "aspect-[690/529]",
  standard: "aspect-[338/259]",
};

export function HealthGuide() {
  return (
    <section id="health-guide" aria-labelledby="guide-title" className="bg-cream">
      <div className="shell pt-16 pb-10 lg:pt-28 lg:pb-12">
        <h2
          id="guide-title"
          className="type-mega text-center text-charcoal-deep"
        >
          Health Guide
        </h2>

        <div className="mt-10 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-x-6">
          {/* Section intro */}
          <div className="lg:col-span-3">
            <div className="border-t border-dotted border-charcoal-deep/55 pt-4">
              <h3 className="type-feature max-w-[280px] text-charcoal-deep">
                Expert insights on health, wellness, and modern care.
              </h3>
              <p className="mt-4 max-w-[270px] text-[16px] leading-[1.45] text-ink-warm">
                Explore expert-backed articles, product tips, and real stories
                designed to help you live and feel your best.
              </p>
              <a href="#health-guide" className="btn btn-dark mt-8">
                View all posts
              </a>
            </div>
          </div>

          {/* Editorial grid: one wide feature + four standard cards */}
          <div className="grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-6">
            {ARTICLES.map((article) => (
              <article
                key={article.title}
                className={cn(
                  "group relative flex flex-col",
                  article.span === 2
                    ? "sm:col-span-2 lg:col-span-4"
                    : "lg:col-span-2",
                )}
              >
                <div
                  className={cn(
                    "relative overflow-hidden rounded-[8px] bg-cream-2",
                    RATIO_CLASS[article.ratio],
                  )}
                >
                  <Image
                    src={article.image}
                    alt={article.alt}
                    fill
                    sizes={
                      article.large
                        ? "(min-width: 1024px) 680px, 100vw"
                        : "(min-width: 1024px) 335px, 50vw"
                    }
                    className="object-cover transition-transform duration-500 ease-out-expo group-hover:scale-[1.04]"
                  />
                </div>
                <h4
                  className={cn(
                    "mt-5 text-[21px] leading-[1.15] font-normal tracking-[-0.012em] text-charcoal-deep",
                    article.large ? "max-w-[560px]" : "max-w-[335px]",
                  )}
                >
                  <a
                    href="#health-guide"
                    className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-offset-4"
                  >
                    {article.title}
                  </a>
                </h4>
                <span
                  aria-hidden="true"
                  className="mt-3 inline-flex items-center gap-2 text-[16px] leading-none font-medium text-charcoal-deep"
                >
                  <ArrowIcon className="size-3.5 transition-transform duration-150 ease-out group-hover:translate-x-0.5" />
                  Read article
                </span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
