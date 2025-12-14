import React from "react";

export default function Hero() {
  return (
    <section
      className="
        relative
        w-full
        min-h-[90vh]
        flex
        items-center
        md:pt-28
        bg-[#222222]
        overflow-hidden
      "
      aria-label="Hero"
    >
      {/* Left  effect */}
      <div
        className="
          pointer-events-none
          absolute
          -left-40
          top-1/9
          h-[400px]   
          w-[320px]
          rounded-full
          bg-[#A47864]/25
          blur-3xl
          z-0          
          
        "
      />

      {/* Content */}
      <div className="relative z-10 max-w-[1270px] mx-auto px-6 py-16 text-center text-white">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-semibold leading-snug mb-4">
          As India celebrates the 75th year of adopting its Constitution,
        </h1>

        <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold leading-snug mb-4">
          it is time for you to <span className="text-[#A47864]">#BeCIVIK</span>
        </h2>

        <p className="max-w-2xl mx-auto text-sm md:text-2xl text-gray-300 mb-10">
          Take the Pulse. Join the Movement. Celebrate the Change.
        </p>

        <button
  class="
    px-6 py-2 
    rounded-full 
    font-semibold text-sm 
    bg-white 
    text-black
    border border-[#c9a896]/60
    transition-all duration-300 ease-in-out
    hover:bg-[#8B6450]        
    hover:border-[#8B6450]    
    hover:shadow-[inset_0_1px_3px_rgba(0,0,0,0.5)]
    hover:text-white
  "
>
  Get Your Pass
</button>

      </div>
    </section>
  );
}
