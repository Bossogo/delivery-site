import HowItWorksSection from "@/components/HowItWorksSection";
import PricingSection from "@/components/PricingSection";
import ServicesSection from "@/components/ServicesSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import NavigationBar from "@/components/NavigationBar";

import Image from "next/image";
import HeroSection from "@/components/HeroSection";
import ServiceCardsSection from "@/components/ServiceCardsSection";
import ServicesCarousel from "@/components/ServicesCarousel";

export default function LandingPage() {
  return (
    <section className="min-h-screen max-w-screen overflow-hidden bg-white">
      <NavigationBar />
      <HeroSection />
      <ServicesSection />
      <HowItWorksSection />
      <PricingSection />
      <ServiceCardsSection />
      <FAQSection />
      <ContactSection />
      <div className="bg-gradient-to-r from-red-700 to-red-600 -mx-4 px-4 py-4">
        <div className=" mx-auto text-center">
          <p className="text-white/90 text-sm font-medium">
            Copyright. Fast-Delivery Company - 2021
          </p>
        </div>
      </div>
    </section>
  );
}
