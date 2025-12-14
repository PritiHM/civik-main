"use client";

import React, { useEffect, useRef, useState } from "react";

const PARTNERS = [
  { name: "ET", logo: "/Partner-1.png" },
  { name: "Netflix", logo: "/Partner-2.png" },
  { name: "Spotify", logo: "/Partner-3.png" },
];

export default function Partners() {
  const scrollRef = useRef(null);
  const rafRef = useRef(null);
  const isPausedRef = useRef(false);
  const [loopedPartners, setLoopedPartners] = useState(() => {
    return Array.from({ length: 6 }).flatMap(() => PARTNERS);
  });

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    // Make sure container can't accidentally produce vertical scroll
    container.style.overflowY = "hidden";
    // allow horizontal pan & iOS momentum
    container.style.touchAction = "pan-x";
    container.style.WebkitOverflowScrolling = "touch";

    // If content still doesn't overflow horizontally, duplicate more
    const ensureOverflow = () => {
      if (container.scrollWidth <= container.clientWidth) {
        setLoopedPartners((prev) => [...prev, ...PARTNERS]);
        return true;
      }
      return false;
    };

    const t = setTimeout(ensureOverflow, 50);

    // rAF scrolling (keeps same as you had)
    const speedPxPerSecond = 40;
    let lastTime = null;

    const computeResetPoint = () => {
      const total = container.scrollWidth;
      const singleSetWidth = (total / loopedPartners.length) * PARTNERS.length;
      return singleSetWidth;
    };

    const step = (timestamp) => {
      if (isPausedRef.current) {
        lastTime = timestamp;
        rafRef.current = requestAnimationFrame(step);
        return;
      }
      if (lastTime == null) lastTime = timestamp;
      const delta = timestamp - lastTime;
      lastTime = timestamp;

      const distance = (speedPxPerSecond * delta) / 1000;
      const resetPoint = computeResetPoint();
      if (resetPoint && resetPoint > 0) {
        if (container.scrollLeft + distance >= resetPoint) {
          const overflowed = container.scrollLeft + distance - resetPoint;
          container.scrollLeft = overflowed;
        } else {
          container.scrollLeft += distance;
        }
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);

    // Pause on user interaction
    const onPointerDown = () => { isPausedRef.current = true; };
    const onPointerUp = () => { isPausedRef.current = false; };
    const onTouchStart = () => { isPausedRef.current = true; };
    const onTouchEnd = () => { isPausedRef.current = false; };
    const onMouseEnter = () => { isPausedRef.current = true; };
    const onMouseLeave = () => { isPausedRef.current = false; };

    container.addEventListener("pointerdown", onPointerDown, { passive: true });
    container.addEventListener("pointerup", onPointerUp, { passive: true });
    container.addEventListener("pointercancel", onPointerUp, { passive: true });

    container.addEventListener("touchstart", onTouchStart, { passive: true });
    container.addEventListener("touchend", onTouchEnd, { passive: true });

    container.addEventListener("mouseenter", onMouseEnter);
    container.addEventListener("mouseleave", onMouseLeave);

    return () => {
      clearTimeout(t);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointerup", onPointerUp);
      container.removeEventListener("pointercancel", onPointerUp);

      container.removeEventListener("touchstart", onTouchStart);
      container.removeEventListener("touchend", onTouchEnd);

      container.removeEventListener("mouseenter", onMouseEnter);
      container.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [loopedPartners]);

  return (
    <section className="text-white pt-10 pb-16 relative">
      <div
        className="
          pointer-events-none
          absolute
          -right-60
          top-1/2
          -translate-y-1/2
          h-[160px]
          w-[370px]
          rounded-full
          bg-[#A47864]/20
          blur-3xl
        "
      />

      <div className="max-w-[1270px] mx-auto px-4">
        <h2 className="text-center text-[40px] font-semibold mb-10">Partners</h2>

        {/* Apply no-scrollbar class + ensure vertical overflow hidden inline */}
        <div
          ref={scrollRef}
          className="w-full overflow-x-auto whitespace-nowrap touch-pan-x no-scrollbar"
          style={{ WebkitOverflowScrolling: "touch", touchAction: "pan-x", overflowY: "hidden" }}
        >
          <div className="inline-flex items-center">
            {loopedPartners.map((partner, idx) => (
              <div
                key={idx}
                className="h-10 flex items-center justify-center mx-8 flex-shrink-0 min-w-[80px]"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="h-8 object-contain w-auto"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
