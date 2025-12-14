// src/app/agenda/Civik.jsx
import React from "react";
import Image from "next/image";

export default function Civik() {
  return (
    <section
      id="home"
      className="
        relative
        w-full
        min-h-[calc(100vh-80px)]
        flex
        items-center
        justify-center
        overflow-hidden
        
      "
    >
      <Image
        src="/Mosaic .png"      
        alt=" mosaic"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-white/70" />

      < div className="relative z-10 max-w-7xl mx-auto px-4 pt-20 text-center text-black">
  <h1 className="text-4xl md:text-5xl font-extrabold tracking-wide mb-6">
    What is{" "}
    <span
      className="inline-block"
      style={{
        textShadow: "0 6px 12px rgba(0,0,0,0.25)" // subtle bottom shadow
      }}
    >
      CIVIK?
    </span>
  </h1>



        <p className="text-3xl md:text-4xl font-semibold leading-relaxed mb-6">
          CIVIK is THE festival for, by and of humans who believe in
          <br />
          K.A.R.M.A. as life&apos;s P.U.R.P.O.S.E.
        </p>

        <p className="text-3xl md:text-4xl font-semibold leading-relaxed mb-10">
          It is a movement to bring together people for culture,
          <br />
          constitution and citizenship.
        </p>

        <p className="text-3xl md:text-6xl font-extrabold tracking-[0.2em] text-black">
          #PURPOSE
        </p>
      </div>
    </section>
  );
}
