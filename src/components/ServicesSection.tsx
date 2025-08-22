import Image from 'next/image'
import React from 'react'

function ServicesSection() {
  return (
    <div className="bg-gray-100 py-15" id="services">
        <div className="container mx-auto text-center md:text-left lg:px-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 md:text-center lg:text-left">Services</h2>
          <p className="text-lg text-gray-900 mb-4 text-wrap lg:w-1/3 md:w-full text-left md:text-center lg:text-left">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc non tellus nullam ultrices netus mauris, phasellus.</p>
          <div className="flex flex-col-reverse mt-8 lg:mt-0 md:flex-col-reverse lg:flex-row">
            <Image
              src="/iphone.png"
              alt="Iphone"
              width={500}
              height={500}
              className="self-center md:self-center lg:self-start"
            />
            <div className="flex items-center flex-wrap gap-y-8 md:gap-y-0">
              <div className="flex items-center text-center md:text-left md:items-start flex-col  md:flex-row flex-auto md:flex-1/2">
                <Image
                  src="/services/street-del.png"
                  alt="Street Delivery Icon"
                  width={60}
                  height={60}
                  className="mr-0 lg:mr-4 w-20 h-20 md:w-20 md:h-20 lg:w-auto lg:h-auto"
                />
                <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Street Delivery</h3>
                <p className="text-lg text-gray-700 mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ultrices faucibus quis viverra facilisis pulvinar diam.</p>
                </div>
              </div>
              <div className="flex items-center text-center md:text-left md:items-start flex-col  md:flex-row flex-auto md:flex-1/2">
                <Image
                  src="/services/city-del.png"
                  alt="City Delivery Icon"
                  width={60}
                  height={60}
                  className="mr-0 lg:mr-4 w-20 h-20 md:w-20 md:h-20 lg:w-auto lg:h-auto"
                />
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">City Delivery</h3>
                  <p className="text-lg text-gray-700 mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ultrices faucibus quis viverra facilisis pulvinar diam.</p>
                </div>
              </div>
              <div className="flex items-center text-center md:text-left md:items-start flex-col  md:flex-row flex-auto md:flex-1/2">
                <Image
                  src="/services/tracking-app.png"
                  alt="Tracking app Icon"
                  width={60}
                  height={60}
                  className="mr-0 lg:mr-4 w-20 h-20 md:w-20 md:h-20 lg:w-auto lg:h-auto"
                />
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Tracking Application</h3>
                  <p className="text-lg text-gray-700 mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ultrices faucibus quis viverra facilisis pulvinar diam.</p>
                </div>
              </div>
              <div className="flex items-center text-center md:text-left md:items-start flex-col  md:flex-row flex-auto md:flex-1/2">
                <Image
                  src="/services/packaging.png"
                  alt="Packaging Icon"
                  width={60}
                  height={60}
                  className="mr-0 lg:mr-4 w-20 h-20 md:w-20 md:h-20 lg:w-auto lg:h-auto"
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
  )
}

export default ServicesSection