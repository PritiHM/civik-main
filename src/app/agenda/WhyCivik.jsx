"use client";

import React, { useEffect, useRef, useState, useLayoutEffect } from "react";

export default function WhyCivik() {
  const words = ["Conference", "Protest", "Fair"];
  const rendered = [...words, words[0]]; // for looping

  // -------------------------
  // RESPONSIVE FONT SIZES
  // -------------------------
  const [headingSize, setHeadingSize] = useState(88); // h1 = 88 desktop, 32 mobile
  const [wordSize, setWordSize] = useState(80); // scrolling words = 80 desktop, 32 mobile

  useEffect(() => {
    function updateSizes() {
      const isMobile = typeof window !== "undefined" && window.innerWidth <= 768;
      setHeadingSize(isMobile ? 32 : 88);
      setWordSize(isMobile ? 32 : 80);
    }
    updateSizes();
    window.addEventListener("resize", updateSizes);
    return () => window.removeEventListener("resize", updateSizes);
  }, []);

  // -------------------------
  // WORD SLIDER LOGIC
  // -------------------------

  const displayTime = 3200;
  const transitionTime = 900;

  const [index, setIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  const wrapRef = useRef(null);
  const timerRef = useRef(null);

  // measure max width
  const measureRefs = useRef([]);
  const [currentWidth, setCurrentWidth] = useState(null);

  useLayoutEffect(() => {
    measureRefs.current = measureRefs.current.slice(0, rendered.length);

    const updateWidths = () => {
      const widths = measureRefs.current.map((el) =>
        el ? Math.ceil(el.getBoundingClientRect().width) : 0
      );
      const maxW = Math.max(...widths);
      if (maxW !== currentWidth) setCurrentWidth(maxW);
    };

    requestAnimationFrame(updateWidths);
    window.addEventListener("resize", updateWidths);
    return () => window.removeEventListener("resize", updateWidths);
  }, [wordSize]); // width must update when font-size changes

  useEffect(() => {
    startAuto();
    return () => stopAuto();
  }, [isPaused]);

  function startAuto() {
    if (timerRef.current || isPaused) return;
    timerRef.current = setInterval(() => {
      setIndex((prev) => prev + 1);
      setIsAnimating(true);
    }, displayTime);
  }

  function stopAuto() {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }

  // snap on last clone word
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    function handler() {
      if (index === rendered.length - 1) {
        setIsAnimating(false);
        setIndex(0);
        requestAnimationFrame(() => requestAnimationFrame(() => setIsAnimating(true)));
      }
    }

    el.addEventListener("transitionend", handler);
    return () => el.removeEventListener("transitionend", handler);
  }, [index, rendered.length]);

  useEffect(() => {
    stopAuto();
    if (!isPaused) startAuto();
  }, [index, isPaused]);

  const translateY = -index * wordSize;

  const styleString = `
    /* import Noto Sans and set base font stack for this component */
    @import url('https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;600;700;800&display=swap');

    .why-civik-root { font-family: 'Noto Sans', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial; -webkit-font-smoothing:antialiased; -moz-osx-font-smoothing:grayscale; }

    .word-window { height: ${wordSize}px; overflow:hidden; display:inline-block; }
    .word-column { display:flex; flex-direction:column; }
    .word-column.animate { transition: transform ${transitionTime}ms cubic-bezier(.2,.8,.2,1); }
    .word-column span { height:${wordSize}px; line-height:${wordSize}px; font-size:${wordSize}px; font-weight:600; }
    /* small accessibility: reduce motion respect */
    @media (prefers-reduced-motion: reduce) {
      .word-column.animate { transition: none !important; }
    }
  `;

  return (
    <section
      className="w-full bg-[#222222] flex items-center justify-center py-20 overflow-hidden"
      aria-labelledby="why-civik"
    >
      <style>{styleString}</style>

      {/* Left Glow */}
      <div
        className="pointer-events-none absolute -left-60 top-1/3 -translate-y-1/2 h-[350px] w-[370px] rounded-full bg-[#A47864]/20 blur-3xl"
        aria-hidden
      />

      {/* Root wrapper with Noto Sans applied */}
      <div className="why-civik-root relative max-w-[1200px] text-center px-6 md:px-0 z-10">
        {/* HEADING 88 / 32 */}
        <h1
          id="why-civik"
          style={{ fontSize: headingSize, fontWeight: 700 }}
          className="text-white tracking-[0.04em] mb-8"
        >
          Why CIVIK
        </h1>

        {/* “It's not a ____” block */}
        <p
          style={{ fontSize: wordSize, lineHeight: `${wordSize}px` }}
          className="text-white mb-6 flex justify-center gap- 5 items-center"
        >
          <span>It’s not a</span>

          {/* Word Scroller (Conference → Protest → Fair) */}
          <span
            className="text-[#A47864] font-semibold ml-3"
            onMouseEnter={() => {
              setIsPaused(true);
              stopAuto();
            }}
            onMouseLeave={() => {
              setIsPaused(false);
              setTimeout(startAuto, 300);
            }}
            style={{
              display: "inline-block",
              width: currentWidth ? `${currentWidth}px` : "auto",
              transition: "width 260ms ease",
              textAlign: "left",
            }}
          >
            <span className="word-window" aria-hidden>
              <span
                ref={wrapRef}
                className={`word-column ${isAnimating ? "animate" : ""}`}
                style={{
                  transform: `translateY(${translateY}px)`,
                }}
              >
                {rendered.map((w, i) => (
                  <span
                    key={i}
                    ref={(el) => (measureRefs.current[i] = el)}
                    style={{ color: "#A47864", whiteSpace: "nowrap" }}
                  >
                    {w}
                  </span>
                ))}
              </span>
            </span>
          </span>
        </p>

        {/* Bottom text */}
        <p style={{ fontSize: wordSize, lineHeight: `${wordSize}px` }} className=" text-white">
          <span className="  font-semibold text-[#A47864]">It’s a cultural movement</span>
          <br />
          <span className="font-semibold text-[#A47864]  mt-4 ">disguised as a celebration.</span>
        </p>
      </div>
    </section>
  );
}
