"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"


export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navLinks = [
    { name: "Electrical", href: "#" },
    { name: "Plumbing", href: "#" },
    { name: "Carpentry", href: "#" },
    { name: "Smart Home", href: "#" },
    { name: "About", href: "#" },
  ]

  return (
    <div className="relative bg-white border-b border-gray-100/50">
      <div className="flex items-center justify-between px-6 lg:px-10 py-5">
        <nav className="flex items-center justify-between w-full max-w-7xl mx-auto font-sans">
          
          <div className="flex items-center gap-6 lg:gap-20">
            {/* Logo */}
            <section className="flex items-center gap-2">
              <div className="relative">
                <Image 
                  src="/images/logo.png" 
                  alt="TaskTap Logo" 
                  width={42} 
                  height={42} 
                  className="object-contain"
                />
              </div>
              <h2 className="font-bold text-[#154ba3] text-xl lg:text-2xl tracking-tight">
                TaskTap
              </h2>
            </section>

            {/* Desktop Menu */}
            <ul className="hidden lg:flex items-center gap-9 text-[#5c6e8c] font-semibold text-[15px]">
              {navLinks.map((link) => (
                <li key={link.name} className="cursor-pointer hover:text-[#154ba3] transition first:text-[#154ba3]">
                  {link.name}
                </li>
              ))}
            </ul>
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-10">
            <div className="flex items-center gap-2.5 cursor-pointer group">
              <svg 
                className="w-5 h-5 text-[#5c6e8c] group-hover:text-[#154ba3] transition" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                strokeWidth="2.5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <span className="text-[#5c6e8c] font-semibold text-[15px] group-hover:text-[#154ba3] transition">Cart</span>
            </div>
            <Link href = '/login'>
            <button className="px-9 py-2.5 bg-[#154ba3] text-white rounded-full font-bold text-[16px] hover:bg-blue-800 transition">
              Sign In
            </button>
            </Link>
            
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 text-[#5c6e8c] hover:text-[#154ba3] transition"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            )}
          </button>

        </nav>
      </div>

      {/* Mobile Sidebar/Menu */}
      <div 
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out border-t border-gray-100 ${
          isMenuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 py-6 space-y-6 bg-white shadow-lg">
          <ul className="space-y-4">
            {navLinks.map((link) => (
              <li 
                key={link.name} 
                className="text-[17px] font-semibold text-[#5c6e8c] hover:text-[#154ba3] transition first:text-[#154ba3]"
                onClick={() => setIsMenuOpen(false)}
              >
                <a href={link.href}>{link.name}</a>
              </li>
            ))}
          </ul>
          
          <div className="pt-6 border-t border-gray-100 space-y-4">
            <div className="flex items-center gap-3 cursor-pointer group">
              <svg 
                className="w-6 h-6 text-[#5c6e8c] group-hover:text-[#154ba3] transition" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                strokeWidth="2"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <span className="text-[17px] font-semibold text-[#5c6e8c] group-hover:text-[#154ba3] transition">Cart</span>
            </div>
            <button className="w-full py-3 bg-[#154ba3] text-white rounded-full font-bold text-[17px] hover:bg-blue-800 transition shadow-sm">
              Sign In
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}