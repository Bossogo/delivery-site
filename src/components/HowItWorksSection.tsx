import React from 'react';
import Image from 'next/image';
import { Calendar, Package, Truck, Send } from 'lucide-react';

const HowItWorksSection = () => {
  const steps = [
    {
      icon: <Calendar className="w-8 h-8 text-white" />,
      title: "Other Verification",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Gravida vitae fermentum"
    },
    {
      icon: <Package className="w-8 h-8 text-white" />,
      title: "Packaging",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Gravida vitae fermentum"
    },
    {
      icon: <Truck className="w-8 h-8 text-white" />,
      title: "Verify Parcel",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Gravida vitae fermentum"
    },
    {
      icon: <Send className="w-8 h-8 absolute bottom-5 left-6 text-white" />,
      title: "Delivery",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Gravida vitae fermentum"
    }
  ];

  return (
    <section className="relative red-orange-gradient pt-20 px-4 overflow-hidden" id=''>
      {/* Header */}
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          How it works
        </h2>
        <p className="text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc non tellus 
          nullam ultrices netus mauris, phasellus.
        </p>
      </div>

      {/* Process Steps */}
      <div className="max-w-6xl mx-auto mb-16">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-0">
          {steps.map((step, index) => (
            <div key={index} className="flex items-center">
              <div className="flex flex-col items-center text-center relative">
                {/* Step Circle */}
                <div className="w-20 h-20 bg-[#FF5A1F] shadow-[0px_14px_40px_0px_#B43403] relative z-10 rounded-full flex items-center justify-center mb-6 hover:scale-105 transition-transform duration-300">
                  {step.icon}
                </div>

                {/* Step Content */}
                <div className="max-w-xs">
                  <h3 className="text-sm font-semibold text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-white/80 text-xs leading-relaxed">
                    {step.description}
                  </p>
                </div>
                
                {/* Connecting Line - positioned absolutely to center on circle */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block z-0 absolute top-10 xl:left-44 xl:w-56 lg:left-40 lg:w-44 h-0.5 bg-white"></div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lady Image */}
      <div className="flex justify-center">
        <div className="relative w-80 h-80 overflow-hidden flex justify-end">
          <Image 
            src="/lady.png" 
            alt="Delivery lady in red uniform"
            width={300}
            height={400}
            className="object-cover"
            priority={false}
          />
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;