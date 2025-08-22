'use client'
import React, { use, useEffect, useState } from 'react'
import Logo from "@/components/Logo";
import Link from "next/link";
import { LayoutGrid } from 'lucide-react';

export default function NavigationBar() {
  const [isFixed, setIsFixed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsFixed(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const closeMenu = () => {
      setMenuOpen(false);
      console.log("closed")
    }

    window.addEventListener('resize', closeMenu);
    window.addEventListener('scroll', closeMenu);
    return () => {
      window.removeEventListener('resize', closeMenu);
      window.removeEventListener('scroll', closeMenu);
    };
  }, [menuOpen]);

  return (
    <nav className={`transition-all duration-300 fixed top-0 left-0 w-full z-50 ${
      isFixed 
        ? 'shadow-lg bg-white/60 backdrop-blur-lg  border-white/20' 
        : 'bg-transparent'
    }`}>
      <div className="flex items-center justify-between px-10 py-6">
        <Logo />

        <div className={`hidden md:flex space-x-6 font-medium ${
          isFixed 
            ? 'text-gray-800' 
            : 'text-black'
        }`}>
          <Link href="/" className="hover:text-orange-500 transition-colors duration-200">
            Home
          </Link>
          <Link href="#services" className="hover:text-orange-500 transition-colors duration-200">
            Services
          </Link>
          <Link href="#pricing" className="hover:text-orange-500 transition-colors duration-200">
            Pricing
          </Link>
          <Link href="#faq" className="hover:text-orange-500 transition-colors duration-200">
            FAQ
          </Link>
          <Link href="#contact" className="hover:text-orange-500 transition-colors duration-200">
            Contact Us
          </Link>
        </div>
        
        <button
          className={`md:hidden flex items-center justify-center w-10 h-10 cursor-pointer transition-transform duration-200 ${menuOpen ? 'rotate-90 text-orange-500' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        ><LayoutGrid /></button>
        
        
      </div>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div className="fixed inset-0 bg-black/60 z-40 md:hidden flex justify-end" onClick={() => setMenuOpen(false)}>
          <div
            className="menu absolute top-0 right-0 w-3/4 max-w-xs h-full bg-white !bg-opacity-100 shadow-lg flex flex-col py-8 px-6 space-y-6 font-medium text-gray-800"
            onClick={e => e.stopPropagation()}
          >
            <Link href="/" className="hover:text-orange-500 transition-colors duration-200" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
            <Link href="#services" className="hover:text-orange-500 transition-colors duration-200" onClick={() => setMenuOpen(false)}>
              Services
            </Link>
            <Link href="#pricing" className="hover:text-orange-500 transition-colors duration-200" onClick={() => setMenuOpen(false)}>
              Pricing
            </Link>
            <Link href="#faq" className="hover:text-orange-500 transition-colors duration-200" onClick={() => setMenuOpen(false)}>
              FAQ
            </Link>
            <Link href="#contact" className="hover:text-orange-500 transition-colors duration-200" onClick={() => setMenuOpen(false)}>
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}