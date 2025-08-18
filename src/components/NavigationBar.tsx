import React from 'react'
import Logo from "@/components/Logo";
import Link from "next/link";

export default function NavigationBar() {
  return (
    <nav className="bg-transparent fixed md:relative lg:fixed top-0 left-0 w-full z-50">
        <div className="flex items-center justify-between px-10 py-6">
            <Logo />
            <div className="text-white md:text-black space-x-4">
            <Link href="/" className="hover:text-gray-700">Home</Link>
            <Link href="#services" className="hover:text-gray-700">Services</Link>
            <Link href="#pricing" className="hover:text-gray-700">Pricing</Link>
            <Link href="#faq" className="hover:text-gray-700">FAQ</Link>
            <Link href="#contact" className="hover:text-gray-700">Contact Us</Link>
            </div>
        </div>
    </nav>
  )
}
