'use client'
import React, { useState } from 'react';
import Image from 'next/image';

const ServicesCarousel = () => {
  const services = [
    {
      title: "Fast Sea Delivery",
      subtitle: "Volutpat etiim sed urna nam ex ante.",
      image: "/sea-delivery.jpg",
      alt: "Container ship for sea delivery"
    },
    {
      title: "Fast Air Delivery",
      subtitle: "Volutpat etiim sed urna nam ex ante.",
      image: "/air-delivery.jpg",
      alt: "Airplane for air delivery"
    },
    {
      title: "Warehouse Logistics",
      subtitle: "Volutpat etiim sed urna nam ex ante.",
      image: "/warehouse-delivery.jpg",
      alt: "Warehouse logistics"
    }
  ];

  const [index, setIndex] = useState(0);
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-[330px] mx-auto">
        <div className="flex overflow-x-hidden gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative min-w-[300px] max-w-xs flex-shrink-0 overflow-hidden rounded-2xl h-64 hover:scale-105 transition-transform duration-300 cursor-pointer"
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              {/* Overlay Gradient */}
              <div className="absolute inset-0 pointer-events-none"
                style={{background: 'linear-gradient(360deg, rgba(254, 150, 94, 0.8) 0%, rgba(193, 23, 23, 0.3) 100%)'}}></div>
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-xl font-bold mb-2 group-hover:text-orange-300 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-white/90 text-sm leading-relaxed">
                  {service.subtitle}
                </p>
              </div>
              {/* Hover Border Effect */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-orange-500/50 rounded-2xl transition-colors duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesCarousel;
