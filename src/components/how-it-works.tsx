import Image from "next/image";
import { PROCESS_STEPS } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Horizontal offset (as % of the panel width) for each step card */
const STEP_LEFT = ["0.4%", "25.6%", "50.5%"];

function StepCard({
  step,
  className,
}: {
  step: (typeof PROCESS_STEPS)[number];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 rounded-[8px] border border-white/10 bg-scrim/60 p-5 backdrop-blur-md md:flex-row md:gap-6 md:p-6",
        className,
      )}
    >
      <div className="flex flex-col gap-3 md:w-[52%] md:shrink-0 md:justify-between md:gap-6">
        <span className="font-mono text-[11px] leading-none tracking-[0.06em] text-white/80">
          [{step.index}]
        </span>
        <h3 className="max-w-[200px] text-[25px] leading-[1.04] font-normal tracking-[-0.015em] text-white">
          {step.title}
        </h3>
      </div>
      <p className="text-[15.5px] leading-[1.4] text-white/95 md:self-end md:text-[16px]">
        {step.body}
      </p>
    </div>
  );
}

export function HowItWorks() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="relative z-10 bg-cream pt-10 lg:pt-3"
    >
      <div className="mx-4">
        <div className="on-dark relative overflow-hidden rounded-[10px] text-white">
          <Image
            src="/images/hiw-bg.avif"
            alt=""
            fill
            sizes="(min-width: 1440px) 1408px, 100vw"
            className="object-cover"
          />
          <div aria-hidden="true" className="hiw-scrim absolute inset-0" />

          <div className="relative z-10 px-6 pt-10 pb-8 md:px-12 md:pt-14 md:pb-12 lg:pb-3">
            <p className="type-lead max-w-[400px] text-white">
              A simple, honest path from a short symptom form to a video visit
              and same-day notes. No waiting room, no travel, no mystery bill at
              the end.
            </p>
            <h2
              id="process-title"
              className="type-mega mt-14 text-white md:mt-[108px]"
            >
              How it works
            </h2>

            {/* Desktop: staggered staircase with dotted connectors */}
            <div className="relative mt-10 hidden h-[545px] lg:-mx-12 lg:mt-[136px] lg:block">
              {PROCESS_STEPS.map((step, i) => (
                <div
                  key={step.index}
                  className="absolute w-[49%]"
                  style={{ left: STEP_LEFT[i], top: `${i * 186}px` }}
                >
                  <StepCard step={step} className="min-h-[172px]" />
                </div>
              ))}
              <span
                aria-hidden="true"
                className="absolute top-[171px] left-[13.5%] h-[99px] w-[12.1%] rounded-bl-[6px] border-b border-l border-dotted border-white/55"
              />
              <span
                aria-hidden="true"
                className="absolute top-[271px] left-[74.4%] h-[101px] w-[14.2%] rounded-tr-[6px] border-t border-r border-dotted border-white/55"
              />
            </div>

            {/* Mobile / tablet: stacked */}
            <ol className="mt-8 grid gap-3 lg:hidden">
              {PROCESS_STEPS.map((step) => (
                <li key={step.index}>
                  <StepCard step={step} />
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
