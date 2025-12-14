// src/components/Header.jsx
"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <header className="w-full bg-black text-white fixed top-0 left-0 z-30">
        <div className="max-w-[1270px] mx-auto flex items-center justify-between px-4 py-6">
          
          {/*  Logo */}
          <Link href="/Mosaic">
            <Image
              src="/civik-logo.png"
              alt="CIVIK Logo"
              height={48}
              width={97}
              className="object-contain cursor-pointer"
            />
          </Link>

          {/*  Navigation */}
          <nav className="hidden md:flex items-center gap-6 ">
            <Link className="hover:text-[#A47864] hover:font-semibold" href="/">Home</Link>
            <Link className="hover:text-[#A47864] hover:font-semibold" href="/agenda">Agenda</Link>
            <Link className="hover:text-[#A47864] hover:font-semibold" href="/contact">Contact Us</Link>
               <Link href="/contact">
            <button className="ml-4 
            bg-white
             text-black
              px-4 py-2 
              rounded-full
               text-sm 
               font-semibold
               hover:bg-[#8B6450]        
               hover:border-[#8B6450]    
               hover:text-white
               hover:shadow-[inset_0_1px_3px_rgba(0,0,0,0.5)]
">
              Get Your Pass
            </button>
            </Link>
          </nav>

          <div className="md:hidden">
            <button
              aria-label="open menu"
              className="text-2xl"
              onClick={() => setIsMenuOpen(true)}
            >
              ☰
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 flex justify-end">
          <button
            className="flex-1 bg-black/50"
            aria-label="close overlay"
            onClick={closeMenu}
          />

          {/* Slide Menu */}
          <div className="w-[82%] bg-[#121212] h-full px-5 py-6 flex flex-col">
            <div className="flex items-center justify-start mb-10">
              <button
                aria-label="close menu"
                className="text-3xl text-white mr-auto"
                onClick={closeMenu}
              >
                ×
              </button>
            </div>

            <nav className="flex flex-col gap-2 text-[16px]">
              <Link
                href="/"
                onClick={closeMenu}
                className="bg-[#b67b5b] text-white px-5 py-3 rounded-[6px] font-semibold w-full"
              >
                Home
              </Link>

              <Link
                href="/agenda"
                onClick={closeMenu}
                className="text-[#f7b978] px-5 py-3 hover:opacity-80 font-medium"
              >
                Agenda
              </Link>

              <Link
                href="/contact"
                onClick={closeMenu}
                className="text-[#f7b978] px-5 py-3 hover:opacity-80 font-medium"
              >
                Contact Us
              </Link>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
