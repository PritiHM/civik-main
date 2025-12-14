import React from "react";

export default function FestivalSnapshot() {
  return (
    <section className="relative max-w-[1270px] mx-auto px-4 pb-14">
      
      {/*blurry  effect */}
      <div
        className="
          pointer-events-none
          absolute
          -left-40
          top-1/4
          -translate-y-1/2
          h-[428px]   
          w-[328px]
          rounded-full
          bg-[#A47864]/20
          blur-3xl
          -z-10
        "
      />

      <div className="text-center mb-10 md:mb-12">
        <h3 className="text-3xl sm:text-4xl md:text-5xl mt-4 font-bold tracking-tight">
          <span className="mr-2 text-[#a47864]">Festival</span>
          <span className="text-white">Snapshot</span>
        </h3>
      </div>

      <div className="rounded-xl overflow-hidden border border-white/10 bg-white/5 relative">
        <img
          src="/snapshot-img.png"
          alt="Festival Snapshot"
          className="
            w-full 
            h-72 sm:h-80 lg:h-[490px]     
            object-cover
          "
        />
      </div>
    </section>
  );
}
