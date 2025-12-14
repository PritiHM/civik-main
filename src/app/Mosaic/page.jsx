"use client";

import React, { useState, useRef, useEffect } from "react";

const MOSAIC_IMAGE = "/mosaic.png";

export default function MosaicDroplet() {
  const containerRef = useRef(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    document.documentElement.style.cursor = "none";
    return () => (document.documentElement.style.cursor = "auto");
  }, []);

  const handlePointerMove = (clientX, clientY) => {
    const rect = containerRef.current.getBoundingClientRect();
    setCursorPos({ x: clientX - rect.left, y: clientY - rect.top });
  };

  const handleMouseMove = (e) => handlePointerMove(e.clientX, e.clientY);
  const handleTouchMove = (e) => {
    if (!e.touches || e.touches.length === 0) return;
    handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
  };

  // tweak these to change look
  const DROPLET_SIZE = 380; // large like your reference
  const ZOOM = 1.85; // magnification inside droplet
  const CHROMA_OFFSET = 0; // no chromatic dispersion for gray/white look

  return (
    <section id="mosaic" className="w-full h-screen bg-black relative flex items-center justify-center">
      <div
        ref={containerRef}
        className="relative w-full h-full overflow-hidden"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        onTouchStart={() => setIsVisible(true)}
        onTouchEnd={() => setIsVisible(false)}
        onTouchMove={handleTouchMove}
      >
        {/* Fullscreen mosaic */}
        <img src={MOSAIC_IMAGE} alt="Mosaic" className="w-full h-full object-cover" />

        {/* Droplet */}
        {isVisible && (
          <div
            aria-hidden
            className="pointer-events-none absolute rounded-full"
            style={{
              width: DROPLET_SIZE,
              height: DROPLET_SIZE,
              left: cursorPos.x - DROPLET_SIZE / 2,
              top: cursorPos.y - DROPLET_SIZE / 2,
              filter: "drop-shadow(0 18px 40px rgba(0,0,0,0.55))",
              borderRadius: "9999px",
              transform: "translateZ(0)",
            }}
          >
            {/* rim: blurred, subtle gray/white ring */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                padding: 8,
                WebkitMask: "radial-gradient(circle at center, black 60%, transparent 100%)",
                mask: "radial-gradient(circle at center, black 60%, transparent 100%)",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "9999px",
                  background: "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.6), rgba(245,245,245,0.28) 30%, rgba(220,220,220,0.06) 55%, transparent 90%)",
                  mixBlendMode: "screen",
                  filter: "blur(30px)",
                  opacity: 0.85,
                }}
              />

              {/* inner matte rim to create thick watery edge */}
              <div
                style={{
                  position: "absolute",
                  inset: 8,
                  borderRadius: "9999px",
                  background: "rgba(255,255,255,0.004)",
                  boxShadow: "inset 0 -18px 32px rgba(0,0,0,0.45), inset 0 8px 18px rgba(255,255,255,0.06)",
                  filter: "blur(px)",
                }}
              />
            </div>

            {/* content mask area (clip to circle) */}
            <div
              style={{
                position: "absolute",
                inset: 12,
                borderRadius: "9999px",
                overflow: "hidden",
                transform: "translateZ(0)",
              }}
            >
              {/* two layered images to keep tonal depth (no chroma). slight offsets for watery distortion */}
              <div style={{ position: "absolute", inset: 0 }}>
                {/* subtle darkened shifted layer (gives thickness) */}
                <img
                  src={MOSAIC_IMAGE}
                  alt="shift"
                  style={{
                    position: "absolute",
                    width: `${ZOOM * 100}%`,
                    height: `${ZOOM * 100}%`,
                    left: -cursorPos.x * (ZOOM - 1) + (DROPLET_SIZE / 2) * (1 - ZOOM) - 2,
                    top: -cursorPos.y * (ZOOM - 1) + (DROPLET_SIZE / 2) * (1 - ZOOM) - 2,
                    objectFit: "cover",
                    mixBlendMode: "normal",
                    opacity: 0.9,
                    filter: "grayscale(1) contrast(1.06) brightness(0.98) blur(1.2px)",
                  }}
                />

                {/* base (slightly softer) magnified image centered */}
                <img
                  src={MOSAIC_IMAGE}
                  alt="base"
                  style={{
                    position: "absolute",
                    width: `${ZOOM * 100}%`,
                    height: `${ZOOM * 100}%`,
                    left: -cursorPos.x * (ZOOM - 1) + (DROPLET_SIZE / 2) * (1 - ZOOM),
                    top: -cursorPos.y * (ZOOM - 1) + (DROPLET_SIZE / 2) * (1 - ZOOM),
                    objectFit: "cover",
                    filter: "grayscale(1) contrast(1.02) brightness(1.02)",
                  }}
                />
              </div>

              {/* internal specular highlights to match reference (soft, white) */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  pointerEvents: "none",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    width: "62%",
                    height: "26%",
                    left: "18%",
                    top: "6%",
                    borderRadius: 9999,
                    background: "radial-gradient(ellipse at 20% 20%, rgba(255,255,255,0.96), rgba(255,255,255,0.55) 30%, transparent 60%)",
                    mixBlendMode: "screen",
                    filter: "blur(10px)",
                    opacity: 0.85,
                  }}
                />

                <div
                  style={{
                    position: "absolute",
                    width: "44%",
                    height: "18%",
                    left: "20%",
                    bottom: "6%",
                    borderRadius: 9999,
                    background: "radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.95), rgba(255,255,255,0.55) 25%, transparent 60%)",
                    mixBlendMode: "screen",
                    filter: "blur(12px)",
                    opacity: 0.95,
                  }}
                />

                {/* subtle grayscale smears to mimic refraction pockets */}
                <div
                  style={{
                    position: "absolute",
                    width: "48%",
                    height: "38%",
                    right: "6%",
                    top: "12%",
                    borderRadius: 9999,
                    background:
                      "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.12), rgba(220,220,220,0.08) 45%, transparent 70%)",
                    mixBlendMode: "overlay",
                    filter: "blur(15px)",
                    opacity: 0.95,
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="sr-only">Droplet magnifier (grayscale, desaturated). Tweak DROPLET_SIZE and ZOOM at top.</div>
    </section>
  );
}
