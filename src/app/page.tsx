import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { IntroSection } from "@/components/intro-section";
import { ProductShowcase } from "@/components/product-showcase";
import { Testimonials } from "@/components/testimonials";
import { MedicalSection } from "@/components/medical-section";
import { HowItWorks } from "@/components/how-it-works";
import { HealthGuide } from "@/components/health-guide";
import { Faq } from "@/components/faq";
import { SiteFooter } from "@/components/site-footer";
import {
  DAILY_WELLNESS_PRODUCTS,
  WEIGHT_LOSS_PRODUCTS,
} from "@/lib/content";

export default function Home() {
  return (
    <div id="top" className="bg-cream text-charcoal-deep">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:inline-flex focus:h-11 focus:items-center focus:rounded-[3px] focus:bg-charcoal focus:px-4 focus:text-[15px] focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      <SiteHeader />

      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Hero />
        <IntroSection />

        <ProductShowcase
          id="weight-loss"
          index="01"
          title="Weight Loss"
          tone="dark"
          accent="sage"
          background="/images/weight-bg.webp"
          description="Discover the power of GLP-1 and GIP medications to support your weight loss journey. Start today and move towards a healthier, more fulfilling life."
          products={WEIGHT_LOSS_PRODUCTS}
          subLead="Achieve your"
          subAccent="weight loss goals"
          subCopy="Explore our weight loss medications to learn how they work, or complete a quick medical intake to get personalized guidance from a licensed provider."
          exploreLabel="Explore Weight Loss"
        />

        <ProductShowcase
          id="daily-wellness"
          index="02"
          title="Daily Wellness"
          tone="light"
          accent="clay"
          background="/images/wellness-bg.webp"
          description="Explore our daily wellness essentials designed to boost confidence, support energy, and help you feel your best every day."
          products={DAILY_WELLNESS_PRODUCTS}
          subLead="Improve your"
          subAccent="daily wellness"
          subCopy="Get clarity on your options. Browse our medical-grade daily wellness treatments, or complete your intake to receive tailored recommendations from a licensed provider."
          exploreLabel="Explore Daily Wellness"
        />

        <Testimonials />
        <MedicalSection />
        <HowItWorks />
        <HealthGuide />
        <Faq />
      </main>

      <SiteFooter />
    </div>
  );
}
