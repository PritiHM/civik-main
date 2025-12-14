import React from "react";

function Card({ title, line2, imgSrc }) {
  return (
    <div
      className="
        group
        bg-white
        rounded-3xl 
        border border-[#c9a896]/40
        p-4
        w-full
        h-36
        flex-shrink-0
        transition-all duration-300
        cursor-pointer

        hover:bg-[#8B6450]
        hover:border-[#8B6450]
        hover:shadow-[inset_0_1px_3px_rgba(0,0,0,0.5)]
      "
    >
      <div className="flex flex-col items-center text-center gap-2 justify-center h-full">

        <img
          src={imgSrc}
          alt={title}
          className="
            w-16 h-16 sm:w-12 sm:h-12 
            object-contain 
            transition-all duration-300
            group-hover:invert 
            group-hover:brightness-0
          "
        />

        <h4
          className="
            text-lg sm:text-base 
            font-semibold leading-tight 
            text-[#a47864] 
            mt-2
            transition-all duration-300
            group-hover:text-white
          "
        >
          {title}
          {line2 && (
            <>
              <br />
              {line2}
            </>
          )}
        </h4>
      </div>
    </div>
  );
}

export default function WhatToExpect() {
  return (
    <div className="w-full">
      <section className="w-full px-4 md:px-10 pt-0 mt-0 pb-12 font-inter">
        
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-4xl font-bold tracking-tight">
            <span className="mr-2 text-[#a47864]">What</span>
            <span className="text-white">to Expect</span>
          </h1>
        </div>

        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-4
            gap-4 md:gap-6
            w-full
            max-w-7xl
            mx-auto
          "
        >
          <Card
            title="Purpose-Powered"
            line2="Performances"
            imgSrc="/music.png"
          />
          <Card title="PESTLE Panels" imgSrc="/image_panel.png" />
          <Card
            title="Karmic Corners"
            line2="(QR + Credits)"
            imgSrc="/image_toll_24px.png"
          />
          <Card title="Civic Café" imgSrc="/image_restaurant.png" />
        </div>
      </section>
    </div>
  );
}
