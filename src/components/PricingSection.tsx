'use client'
import React, { useState } from 'react';
import { Check, Star } from 'lucide-react';
const PricingSection = () => {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: "Basic",
      monthlyPrice: 49,
      yearlyPrice: 39,
      features: [
        "Local delivery",
        "Local delivery", 
        "Local delivery"
      ],
      buttonText: "Get Started",
      popular: false
    },
    {
      name: "Pro",
      monthlyPrice: 99,
      yearlyPrice: 79,
      features: [
        "Local delivery",
        "Local delivery",
        "Local delivery",
        "Local delivery"
      ],
      buttonText: "Get Started",
      popular: true
    },
    {
      name: "Premium",
      monthlyPrice: 128,
      yearlyPrice: 99,
      features: [
        "Local delivery",
        "Local delivery",
        "Local delivery",
        "Local delivery",
        "Local delivery"
      ],
      buttonText: "Get Started",
      popular: false
    }
  ];

  return (
    <section className="py-20 px-4 bg-gray-50">
      {/* Header */}
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Price
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc non tellus 
          nullam ultrices netus mauris, phasellus.
        </p>
      </div>

      {/* Pricing Toggle */}
      <div className="flex justify-center mb-16">
        <div className="bg-white rounded-full p-1 shadow-lg">
          <button
            onClick={() => setIsYearly(false)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              !isYearly 
                ? 'bg-orange-500 text-white shadow-md' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setIsYearly(true)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              isYearly 
                ? 'bg-orange-500 text-white shadow-md' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Yearly
          </button>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:shadow-orange-500/45 transition-all duration-300 ring-2 ring-orange-200 ${
                plan.popular ? 'shadow-[0px_24px_40px_0px_#FF5A1F40]' : ''
              }`}
            >

              {/* Plan Name */}
              <div className='flex justify-between'>
                <h3 className="text-2xl font-bold text-orange-500 mb-6">
                  {plan.name}
                </h3>
                {plan.popular && (
                  <div className="bg-orange-100 text-orange-500 px-4 py-1 rounded-sm text-sm font-medium flex items-center gap-1 self-start">
                    <span><Star className="w-3 h-3 fill-orange-500 text-orange-500" /></span>
                    Popular
                  </div>
                )}
              </div>
              {/* Price */}
              <div className="mb-8">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-orange-500">
                    ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                  </span>
                  <span className="text-gray-500 text-sm">
                    /{isYearly ? 'year' : 'month'}
                  </span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-gray-900 font-medium">{feature}</p>
                      <p className="text-gray-500 text-sm">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Molestie
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button className="w-full bg-gradient-to-r from-red-500 to-orange-500 text-white py-3 px-6 rounded-lg font-medium hover:from-red-600 hover:to-orange-600 transition-all duration-300 hover:scale-105">
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;