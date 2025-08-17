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
    <section className="relative red-orange-gradient pt-20 px-4 overflow-hidden">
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
                <div className="w-20 h-20 bg-orange-600 relative z-10 rounded-full flex items-center justify-center mb-6 shadow-lg hover:scale-105 transition-transform duration-300">
                  {step.icon}
                </div>

                {/* Step Content */}
                <div className="max-w-xs">
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-white/80 text-xs leading-relaxed">
                    {step.description}
                  </p>
                </div>
                
                {/* Connecting Line - positioned absolutely to center on circle */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block z-0 absolute top-10 xl:left-44 xl:w-56 lg:left-40 lg:w-44 h-0.5 bg-orange-300"></div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Person Image */}
      <div className="flex justify-center">
        <div className="relative w-80 h-80 overflow-hidden">
          <Image 
            src="/lady.png" 
            alt="Delivery person in red uniform"
            width={300}
            height={400}
            className="object-cover"
            priority={false}
          />
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
      <div className="absolute bottom-32 left-10 w-16 h-16 bg-white/10 rounded-full blur-lg"></div>
    </section>
  );
};

export default HowItWorksSection;