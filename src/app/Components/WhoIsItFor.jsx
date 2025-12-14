"use client";

import { useEffect, useRef } from "react";

const AUDIENCE = [
  { title: "Students", image: "/Students.png" },
  { title: "Women", image: "/Women.png" },
  { title: "Professionals", image: "/Professionals.png" },
  { title: "Artists", image: "/Artists.jpeg" },
];

export default function WhoIsItFor() {
  const scrollRef = useRef(null);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const scrollDistance = 260 + 20;

    const scrollInterval = setInterval(() => {
      const nextScroll = container.scrollLeft + scrollDistance;

      if (nextScroll >= container.scrollWidth - container.clientWidth) {
        container.scrollLeft = 0;
      } else {
        container.scrollTo({
          left: nextScroll,
          behavior: "smooth",
        });
      }
    }, 3000);

    return () => clearInterval(scrollInterval);
  }, []);

  return (
    <section className="mt-20 relative overflow-hidden">
      <div className="text-white py-10 lg:py-14">
        {/* TOP SECTION */}
        <div className="flex flex-col gap-10 lg:flex-row lg:items-stretch lg:h-[300px]">
          {/* LEFT TEXT */}
          <div className="lg:w-[32%] xl:w-[28%] px-6 lg:px-12 text-center lg:text-left">
            <h2 className="mt-3 leading-tight text-[42px] lg:text-[48px] font-semibold">
              <span className="text-[#A47864] text-[42px] lg:text-[48px] mr-2">
                Who
              </span>
              is <br className="hidden lg:block" /> it for?
            </h2>

            <p className="mt-4 text-[20px] lg:text-[17px] leading-relaxed max-w-[280px] mx-auto lg:mx-0">
              Believe in the power
              of <br /> humanity with purpose?
              You <br /> are IT.
            </p>
          </div>

          {/* RIGHT CARDS */}
          <div className="lg:flex-1 flex items-stretch overflow-visible lg:overflow-hidden px-6 lg:px-0">
            <div
              ref={scrollRef}
              className="
                w-full
                overflow-visible
                lg:overflow-x-auto
                hide-scrollbar
                pb-3
                scroll-smooth
              "
            >
              <div
                className="
                  flex 
                  flex-col gap-6
                  lg:flex-row lg:gap-5 lg:min-w-max lg:h-full
                "
              >
                {AUDIENCE.map((card) => (
                  <div
                    key={card.title}
                    className="
                      relative 
                      w-full 
                      h-[250px] 
                      lg:w-[260px] lg:h-full 
                      rounded-[26px] 
                      overflow-hidden 
                      bg-neutral-700/60 
                      flex-shrink-0
                    "
                  >
                    {/* IMAGE */}
                    <img
                      src={card.image}
                      alt={card.title}
                      className="
                        h-full w-full object-cover 
                        grayscale 
                        opacity-90 
                        transition duration-300 
                        lg:hover:grayscale-0 
                        lg:hover:opacity-100
                      "
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    {/*  bottom */}
                   <p
  className="
    absolute 
    bottom-5 
    left-1/2 
    -translate-x-1/2
    text-xl 
    lg:text-xl
    font-semibold 
    tracking-wide 
    text-[#A47864]
    drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]
  "
>
  {card.title}
</p>

                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM  */}
        <div className="w-full flex justify-center">
          <p className="mt-10 lg:mt-12 text-[16px] lg:text-[20px] font-medium px-6 text-center">
            If you want your life to stand for something,{" "}
            <span className="font-bold text-[#A47864]">#BeCIVIK</span> and begin
            now.
          </p>
        </div>
      </div>
    </section>
  );
}
