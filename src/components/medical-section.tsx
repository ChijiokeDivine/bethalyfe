import Image from "next/image";
import { cn } from "@/lib/utils";
import { ArrowIcon } from "./ui";

/**
 * Three proof points sit as frosted cards over the portrait on desktop
 * (positions mirror the reference overlay) and stack as plain cards on
 * smaller screens where the portrait is shown in normal flow.
 */
const PROOFS = [
  {
    value: "MDCN checked",
    label: "Every doctor is licence-verified before their first slot",
    pos: "left-[61.3%] top-[16.9%] h-[14.4%] w-[25%]",
  },
  {
    value: "20 minutes",
    label: "One doctor, one patient, no queue",
    pos: "left-[14.4%] top-[53.6%] h-[10.7%] w-[33.5%]",
  },
  {
    value: "One price",
    label: "Pay once per visit, no subscription, no HMO claims",
    pos: "left-[73.1%] top-[53.6%] h-[19.4%] w-[39.5%]",
  },
];

export function MedicalSection() {
  return (
    <section
      id="medical"
      aria-labelledby="medical-title"
      className="relative overflow-hidden bg-cream lg:min-h-[1087px]"
    >
      <div
        aria-hidden="true"
        className="medical-glow pointer-events-none absolute inset-0"
      />

      {/* Desktop portrait layer — pinned to the same composition as the reference */}
      <div className="pointer-events-none absolute top-[108px] left-[17%] hidden h-[1125px] w-[68%] lg:block">
        <Image
          src="/images/Man in Modern Office-Photoroom.png"
          alt=""
          aria-hidden="true"
          fill
          sizes="(min-width: 1440px) 806px, 60vw"
          className="object-contain object-top"
        />
        <div className="absolute inset-0">
          {PROOFS.map((proof, index) => (
            <div
              key={proof.value}
              className={cn(
                "proof-card absolute flex flex-col justify-between p-5",
                index === 2 && "p-6",
                proof.pos,
              )}
            >
              <span
                className={cn(
                  "font-normal tracking-[-0.02em] text-charcoal-deep",
                  index === 2 ? "text-[30px] leading-none" : "text-[22px] leading-none",
                )}
              >
                {proof.value}
              </span>
              <span
                className={cn(
                  "leading-[1.3] text-ink-warm",
                  index === 2 ? "max-w-[240px] text-[15px]" : "text-[13px]",
                )}
              >
                {proof.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="shell relative">
        <div className="grid gap-8 pt-16 pb-12 lg:grid-cols-12 lg:items-start lg:gap-x-6 lg:pt-0 lg:pb-0">
          {/* Copy */}
          <div className="relative z-10 lg:col-span-5 lg:pt-2 lg:pl-[103px]">
            <h2
              id="medical-title"
              className="max-w-[560px] text-[length:clamp(2.125rem,1.285rem+3.43vw,4.375rem)] leading-[0.95] font-normal tracking-[-0.02em] text-charcoal-deep"
            >
              Video care, your way.
            </h2>
            <div
              aria-hidden="true"
              className="mt-8 max-w-[345px] border-t border-dotted border-charcoal-deep/55 lg:mt-12"
            />
            <div className="mt-6 max-w-[345px]">
              <p className="text-body-lg leading-[1.35] text-charcoal-deep">
                General practice, 100% online
              </p>
              <p className="mt-4 text-[15px] leading-[1.42] text-ink-warm">
                A short intake tells your doctor what is wrong before the call.
                Then twenty unhurried minutes to ask questions, get a clear plan,
                and leave with same-day notes.
              </p>
              <a href="#footer" data-join-modal className="btn btn-dark mt-9">
                <ArrowIcon />
                Join early access
              </a>
            </div>
          </div>
        </div>

        {/* Mobile / tablet portrait + proof cards in normal flow */}
        <div className="lg:hidden">
          <div className="relative mx-auto -mb-10 w-full max-w-[360px] sm:max-w-[420px]">
            <Image
              src="/images/Man in Modern Office-Photoroom.png"
              alt="Smiling Good Life patient holding a foam roller and her phone"
              width={1037}
              height={1448}
              sizes="(min-width: 640px) 420px, 92vw"
              className="h-auto w-full"
            />
          </div>
          <ul className="relative z-10 grid gap-3 pb-14 sm:grid-cols-3">
            {PROOFS.map((proof) => (
              <li
                key={proof.value}
                className="flex flex-col gap-2 rounded-[8px] bg-cream-2 p-4 ring-1 ring-hairline-warm"
              >
                <span className="text-[20px] leading-none font-normal tracking-[-0.02em] text-charcoal-deep">
                  {proof.value}
                </span>
                <span className="text-[14px] leading-[1.35] text-ink-warm">
                  {proof.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
