import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { IntroSection } from "@/components/intro-section";
import { ProductShowcase } from "@/components/product-showcase";
import { Testimonials } from "@/components/testimonials";
import { MedicalSection } from "@/components/medical-section";
import { HowItWorks } from "@/components/how-it-works";
import { Faq } from "@/components/faq";
import { SiteFooter } from "@/components/site-footer";
import { WEIGHT_LOSS_PRODUCTS } from "@/lib/content";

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
          title="General Practice"
          tone="dark"
          accent="sage"
          background="/images/pexels-mart-production-8846270.jpg"
          description="Everyday, non-emergency care by video with a licensed Nigerian doctor. Fever, malaria, infections, pain and repeat prescriptions, handled without the trip."
          products={WEIGHT_LOSS_PRODUCTS}
          subLead="See a doctor"
          subAccent="on your own time"
          subCopy="See what every visit includes, what video care cannot treat, and the price before you book. No subscription, no HMO paperwork, no surprises."
          exploreLabel="Explore GP services"
        />

      

        <Testimonials />
        <MedicalSection />
        <HowItWorks />
       
        <Faq />
      </main>

      <SiteFooter />
    </div>
  );
}
