'use client'
import Image from 'next/image'
import React, { useEffect } from 'react'
import { useState } from 'react';

interface LoginData {
    fullname: string, 
    email: string,
    password: string
}
function GetStartedPage() {
      const [formData, setFormData] = useState({
        fullname: '',
        email: '',
        password: ''
      });
      const [isFilled, setIsFilled] = useState(false)
    
      const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
      ) => {
        const { name, value } = e.target;
        setFormData(prev => ({
          ...prev,
          [name]: value
        }));
      };
    
      const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Handle form submission here
        console.log('Form submitted:', formData);
      };

      const updatefilled = (formData: LoginData) => {
        if (formData.email && formData.fullname && formData.password) {
            setIsFilled(true)
        } else setIsFilled(false)
        return
      }
      useEffect(() => {
        updatefilled(formData)
      }, [formData])
      
  return (
    <section className='h-screen overflow-hidden bg-orange-600'>
        <div className='flex h-full'>
            <div className='lg:w-1/2 md:hidden py-15 px-4 lg:flex flex-col xl:justify-center lg:justify-between md:justify-between'>
                <div className='mb-4'>
                    <h2 className='lg:text-6xl xl:text-7xxl font-bold text-white'>You order and We deliver</h2>
                    <div className="my-2 w-0 h-0 border-l-[100px] border-r-[100px] border-b-[32px] bg-transparent border-transparent border-b-white"></div>
                </div>
                <div className='w-sm self-center'>
                    <Image
                        src='/house.png'
                        height={701}
                        width={663}
                        alt='house'
                    />
                </div>
            </div>
            <div className='bg-white lg:w-1/2 md:w-full  py-15 px-4 rounded-l-4xl md:block lg:block flex-col justify-center xl:flex'>
                <div className='flex flex-col '>
                    <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">Create Account</h2>
                    <div className='flex gap-x-10 justify-center'>
                        <button className='w-1/3 bg-gray-100 text-black py-3 px-6 rounded-lg font-medium transition-all duration-300 hover:scale-105 shadow-lg'>
                            Sign up with Google
                        </button>
                        <button className='w-1/3 md:text-wrap xl:text-nowrap g:text-nowrap bg-gray-100 text-black py-3 px-6 rounded-lg font-medium transition-all duration-300 hover:scale-105 shadow-lg'
                        >Sign up with Facebook</button>
                    </div>
                    <p className='font-black text-black text-center mt-6'>OR</p>
                    <div className="w-2/3 mx-auto mb-20">
                        <div className="p-8">
                            <form className="space-y-6" onSubmit={handleSubmit}>
                            {/* Name Field */}
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">
                                Full Name
                                </label>
                                <input
                                type="text"
                                name="fullname"
                                value={formData.fullname}
                                onChange={handleInputChange}
                                placeholder="Full Name"
                                className="w-full px-4 py-3 border-0 border-b-2 border-gray-400 outline-0 text-gray-700"
                                />
                            </div>

                            {/* Email Field */}
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">
                                Email
                                </label>
                                <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                placeholder="Email"
                                className="w-full px-4 py-3 border-0 border-b-2 border-gray-400 outline-0 text-gray-700"
                                />
                            </div>

                            {/* Password Field */}
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">
                                Password
                                </label>
                                <input
                                type='password'
                                name="password"
                                value={formData.password}
                                onChange={handleInputChange}
                                placeholder="Password"
                                className="w-full px-4 py-3 border-0 border-b-2 outline-0 border-gray-400 text-gray-700"
                                ></input>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className={isFilled? "w-full transition-all duration-300 hover:scale-105 text-white py-3 px-6 rounded-lg font-medium shadow-lg bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 " 
                                    : "w-full transition-all duration-300 hover:scale-105 text-white py-3 px-6 rounded-lg font-medium shadow-lg bg-gray-400"}
                            >
                                Create Account
                            </button>
                            </form>
                        </div>
                        </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default GetStartedPage