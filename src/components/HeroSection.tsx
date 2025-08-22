import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

export default function HeroSection() {
  return (
    <div className="flex">
            <div className="lg:w-1/2 md:w-full  flex flex-col items-start justify-between p-30 lg:p-10 bg-transparent text-black">
            
              <div className="flex flex-col items-start justify-center h-full">
                <h1 className="text-4xl font-bold mb-4">The 
                  <span className="text-orange-500"> faster than light</span> delivery other system to you next customers
                  </h1>
                <p className="text-lg mb-8 text-gray-500">It is easy to register your compani and then we will do all delivery stuff for you very fast.</p>
                <Link href="/get-started" className="bg-linear-90 from-red-400 to-orange-300 text-white px-6 py-3 rounded-lg">
                  Register you Company Now
                </Link>
              </div>
            </div>
    
            <div className="w-1/2 relative hidden md:hidden lg:flex justify-end hero-gradient pt-10 pe-10 ">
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
  )
}
