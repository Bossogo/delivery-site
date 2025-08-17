'use client'
import React, { useState } from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import Logo from './Logo';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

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

  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6 text-white" />,
      text: "105 Street 2th floor"
    },
    {
      icon: <Phone className="w-6 h-6 text-white" />,
      text: "+880 17 24 00",
      highlight: true
    },
    {
      icon: <Mail className="w-6 h-6 text-white" />,
      text: "contact@deliver.com"
    }
  ];

  const navigationLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact us', href: '#contact' }
  ];

  return (
    <section className="red-orange-gradient pt-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Contact Us
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing 
            elit. Nunc non tellus nullam ultrices netus mauris, 
            phasellus.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-16">
          {contactInfo.map((info, index) => (
            <div
              key={index}
              className={`flex flex-col items-center text-center p-6 rounded-lg transition-all duration-300 hover:scale-105 ${
                info.highlight 
                  ? 'bg-red-600 shadow-lg' 
                  : 'bg-transparent backdrop-blur-sm hover:bg-white/20'
              }`}
            >
              <div className="mb-3">
                {info.icon}
              </div>
              <p className="text-white font-medium">
                {info.text}
              </p>
            </div>
          ))}
        </div>

        {/* Contact Form */}
        <div className="max-w-2xl mx-auto mb-20">
          <div className="bg-white rounded-2xl p-8 shadow-2xl">
            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* Name Field */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Christian Bell"
                  className="w-full px-4 py-3 border-2 border-red-300 rounded-lg focus:border-red-500 focus:outline-none transition-colors duration-200 text-gray-700"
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
                  placeholder="em@il"
                  className="w-full px-4 py-3 border-2 border-red-300 rounded-lg focus:border-red-500 focus:outline-none transition-colors duration-200 text-gray-700"
                />
              </div>

              {/* Message Field */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Message..."
                  rows={6}
                  className="w-full px-4 py-3 border-2 border-red-300 rounded-lg focus:border-red-500 focus:outline-none transition-colors duration-200 resize-none text-gray-700"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-red-500 to-orange-500 text-white py-3 px-6 rounded-lg font-medium hover:from-red-600 hover:to-orange-600 transition-all duration-300 hover:scale-105 shadow-lg"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        {/* Footer */}
        <footer className="mt-20">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-8 pb-8">
            <Logo theme="light" />

            {/* Navigation Links */}
            <nav className="flex flex-wrap justify-center gap-10">
              {navigationLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-white/90 hover:text-white transition-colors duration-200 font-medium text-lg"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>
        </footer>
      </div>
    </section>
  );
};

export default ContactSection;