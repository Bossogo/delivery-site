import HowItWorksSection from "@/components/HowItWorksSection";
import PricingSection from "@/components/PricingSection";
import ServicesSection from "@/components/ServicesSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Image from "next/image";
import Link from "next/link";
import { Contact } from "lucide-react";
import Logo from "@/components/Logo";

export default function LandingPage() {
  return (
    <section className="min-h-screen bg-white">
      <nav className="bg-transparent fixed top-0 left-0 w-full z-50">
        <div className="flex items-center justify-between px-10 py-6">
          <Logo />
          <div className="space-x-4">
            <Link href="/" className="text-white hover:text-gray-700">Home</Link>
            <Link href="/services" className="text-white hover:text-gray-700">Services</Link>
            <Link href="/pricing" className="text-white hover:text-gray-700">Pricing</Link>
            <Link href="/faq" className="text-white hover:text-gray-700">FAQ</Link>
            <Link href="/contact" className="text-white hover:text-gray-700">Contact Us</Link>
          </div>
        </div>
      </nav>
      <div className="flex">
        <div className="w-1/2 flex flex-col items-start justify-between p-10 bg-transparent text-black">
        
          <div className="flex flex-col items-start justify-center h-full">
            <h1 className="text-4xl font-bold mb-4">The 
              <span className="text-orange-500"> fastest than light</span> delivery other system to you next customers
              </h1>
            <p className="text-lg mb-8 text-gray-500">It is easy to register your compani and then we will do all delivery stuff for you very fast.</p>
            <Link href="/get-started" className="bg-linear-90 from-red-400 to-orange-300 text-white px-6 py-3 rounded-lg">
              Register you Company Now
            </Link>
          </div>
        </div>

        <div className="w-1/2 relative flex justify-end hero-gradient pt-10 pe-10">
          <div className="flex flex-col items-end justify-between h-full pt-10">
            <div className="relative w-full h-full">
              <Image
              src="/hero-image.png"
              alt="Hero Image"
              width={747}
              height={703}
              className="object-contain -ml-50 md:-ml-40 lg:-ml-20"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="bg-gray-100 py-10">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Services</h2>
          <p className="text-lg text-gray-900 mb-4 text-wrap w-1/3">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc non tellus nullam ultrices netus mauris, phasellus.</p>
          <div className="flex">
            <Image
              src="/iphone.png"
              alt="Iphone"
              width={500}
              height={500}
              className="max--md"
            />
            <div className="flex items-center flex-wrap gap-y-0">
              <div className="flex items-start flex-1/2">
                <Image
                  src="/services/street-del.png"
                  alt="Street Delivery Icon"
                  width={60}
                  height={60}
                  className="mr-4"
                />
                <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Street Delivery</h3>
                <p className="text-lg text-gray-700 mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ultrices faucibus quis viverra facilisis pulvinar diam.</p>
                </div>
              </div>
              <div className="flex items-start flex-1/2">
                <Image
                  src="/services/city-del.png"
                  alt="City Delivery Icon"
                  width={60}
                  height={60}
                  className="mr-4"
                />
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">City Delivery</h3>
                  <p className="text-lg text-gray-700 mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ultrices faucibus quis viverra facilisis pulvinar diam.</p>
                </div>
              </div>
              <div className="flex items-start flex-1/2">
                <Image
                  src="/services/tracking-app.png"
                  alt="Tracking app Icon"
                  width={60}
                  height={60}
                  className="mr-4"
                />
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Tracking Application</h3>
                  <p className="text-lg text-gray-700 mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ultrices faucibus quis viverra facilisis pulvinar diam.</p>
                </div>
              </div>
              <div className="flex items-start flex-1/2">
                <Image
                  src="/services/packaging.png"
                  alt="Packaging Icon"
                  width={60}
                  height={60}
                  className="mr-4"
                />
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Packaging</h3>
                  <p className="text-lg text-gray-700 mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ultrices faucibus quis viverra facilisis pulvinar diam.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <HowItWorksSection />
      <PricingSection />
      <ServicesSection />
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
