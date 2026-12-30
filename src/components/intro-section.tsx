import Image from "next/image";
import { FlaskConical, ShieldCheck, Stethoscope, Truck } from "lucide-react";
import { INTRO_FEATURES } from "@/lib/content";

const ICONS = {
  stethoscope: Stethoscope,
  flask: FlaskConical,
  truck: Truck,
  shield: ShieldCheck,
} as const;

export function IntroSection() {
  return (
    <section
      id="about"
      aria-labelledby="intro-title"
      className="relative overflow-hidden bg-cream"
    >
      {/* Mobile / tablet: the still-life sits in normal flow above the copy */}
      <div className="relative lg:hidden">
        <Image
          src="/images/pexels-polina-tankilevitch-7382381.png"
          alt="Good Life treatment boxes, vials and a pump bottle arranged on a warm cream backdrop"
          width={1600}
          height={1395}
          sizes="100vw"
          className="h-auto w-full"
        />
      </div>

      {/* Desktop: full-bleed backdrop; the top 64px tuck under the hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-16 hidden lg:block"
      >
        <Image
          src="/images/pexels-polina-tankilevitch-7382381.png"
          alt=""
          width={1600}
          height={1395}
          sizes="100vw"
          className="h-auto w-full [mask-image:linear-gradient(to_bottom,black_78%,transparent_99%)]"
        />
      </div>

      <div className="shell relative">
        <div className="pt-4 pb-12 lg:min-h-[812px] lg:pt-[108px]">
          <div className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-6">
            <div className="hidden lg:col-span-5 lg:block" />
            <div className="lg:col-span-6 lg:col-start-7">
              <h2
                id="intro-title"
                className="type-section max-w-[560px] text-charcoal-deep"
              >
                Care that fits your day
              </h2>
              <div className="mt-8 max-w-[470px] lg:mt-12">
                <div
                  aria-hidden="true"
                  className="border-t border-dotted border-charcoal-deep/55"
                />
                <p className="mt-5 text-body-lg leading-[1.4] text-ink-warm">
                  Most care means a queue, a commute and a rushed five minutes.
                  BetaLyfe gives you a licensed doctor on video, twenty unhurried
                  minutes, and notes the same day.
                </p>
                <a href="#footer" data-join-modal className="btn btn-dark mt-7">
                  Join early access
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Quality-care pillars */}
        <div className="pt-12 pb-28 lg:pt-20 lg:pb-48">
          <h3 className="max-w-[440px] text-[length:clamp(2rem,1.4rem+1.7vw,2.75rem)] leading-[1.05] font-normal tracking-[-0.025em] text-charcoal-deep">
            Built around one doctor and one patient
          </h3>
          <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {INTRO_FEATURES.map((feature) => {
              const Icon = ICONS[feature.icon];
              return (
                <li
                  key={feature.title}
                  className="border-t border-dotted border-charcoal-deep/55 pt-5"
                >
                  <Icon
                    aria-hidden="true"
                    className="size-6 text-charcoal-deep"
                    strokeWidth={1.5}
                  />
                  <h4 className="type-feature mt-6 text-charcoal-deep">
                    {feature.title}
                  </h4>
                  <p className="mt-2 max-w-[310px] text-[14px] leading-[1.36] text-ink-warm">
                    {feature.body}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
