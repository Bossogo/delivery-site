import React from 'react';
import Image from 'next/image';

const ServicesSection = () => {
  const services = [
    {
      title: "Fast Sea Delivery",
      subtitle: "Volutpat etiim sed urna nam ex ante.",
      image: "/sea-delivery.jpg", 
      alt: "Container ship for sea delivery"
    },
    {
      title: "Fast Sea Delivery",
      subtitle: "Volutpat etiim sed urna nam ex ante.",
      image: "/air-delivery.jpg", 
      alt: "Airplane for air delivery"
    },
    {
      title: "Fast Sea Delivery",
      subtitle: "Volutpat etiim sed urna nam ex ante.",
      image: "/warehouse-delivery.jpg", 
      alt: "Warehouse logistics"
    }
  ];

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl h-64 hover:scale-105 transition-transform duration-300 cursor-pointer"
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
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/70 via-black/20 to-transparent"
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

export default ServicesSection;