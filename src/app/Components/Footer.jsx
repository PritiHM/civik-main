"use client";

import React from "react";
import { usePathname } from "next/navigation";

const Footer = () => {
  const pathname = usePathname();

  // This hide footer on contact page
  if (pathname === "/contact") {
    return null;
  }

  return (
    <footer className="w-full">
  
      <div className="w-full h-[0.5px] bg-[#A47864]"></div>

      <div className="max-w-6xl mx-auto px-2 sm:px-4 lg:px-6 py-10 md:pl-0">
       
        <div
          className="
            grid 
            grid-cols-1 
            md:grid-cols-3 
            gap-10 
            items-center
            text-center
          "
        >
          {/* Follow Us Section */}
          <div className="order-1 md:order-3 text-center md:text-right">

  <h3 className="text-lg font-semibold text-white ml-4 md:ml-6">
    Follow us on
  </h3>

  <div className="mt-4 flex justify-center md:justify-end gap-4 md:mr-6 lg:mr-3">
    <a href="#" aria-label="Instagram">
      <img
        src="/Instagram.png"
        alt="Instagram"
        className="h-7 w-7 object-contain"
      />
    </a>

    <a href="#" aria-label="LinkedIn">
      <img
        src="/LinkedIn.png"
        alt="LinkedIn"
        className="h-7 w-7 object-contain"
      />
    </a>
  </div>

</div>


          {/* Join Community */}
          <div className="order-2 text-center md:text-left">
            <h3 className="text-lg font-semibold text-white">
              Join Community for Updates
            </h3>

            <div className="mt-4 flex flex-row items-center gap-3 justify-center md:justify-start">
              <input
                type="text"
                placeholder="Enter your number"
                className="
                  min-w-[160px] max-w-[180px] 
                  rounded-md bg-white px-3 py-2 
                  text-sm text-black placeholder-gray-500 outline-none 
                  focus:ring-2 focus:ring-[#A47864]
                "
              />

              <button
                className="
                  rounded-md bg-white px-5 py-2 
                  text-sm font-semibold text-black 
                  shadow hover:bg-gray-200 transition
                "
              >
                Submit
              </button>
            </div>
          </div>

          {/* Logo */}
          <div className="order-3 md:order-2 flex flex-col items-center justify-center">
            <img
              src="/civik-logo.png"
              alt="CIVIK Logo"
              className="h-16 object-contain"
            />

            <p className="mt-3 text-xs md:text-sm text-white/70">
              All rights reserved | Copyright 2025
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
