import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
type LogoProps = {
  theme?: string;
};
function Logo({ theme = "dark" }: LogoProps) {
  return (
    <div className={`flex items-center space-x-4 text-${theme === "dark" ? "black" : "white"}`}>
        <Image src={theme == "dark" ? "/logo-orange.png" : "/logo-white.png"}
            alt="Logo"
            width={50}
            height={50}
            className="rounded-full" />
        <Link href="/" className="text-2xl font-bold">
            Deliver
        </Link>
    </div>
  )
}

export default Logo