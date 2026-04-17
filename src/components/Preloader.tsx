"use client";

import { useEffect, useRef, useState } from "react";

export default function Preloader() {
  const [gone, setGone] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const init = async () => {
      const { gsap } = await import("gsap");

      // Lock scroll while preloader is visible
      document.body.style.overflow = "hidden";

      const tl = gsap.timeline({ delay: 1.8 });

      // 1. Zoom the text way in
      tl.to(textRef.current, {
        scale: 18,
        duration: 1.1,
        ease: "power3.in",
        transformOrigin: "center center",
      })
      // 2. Fade the whole overlay out
      .to(wrapRef.current, {
        opacity: 0,
        duration: 0.35,
        ease: "power2.out",
      }, "-=0.15")
      .then(() => {
        document.body.style.overflow = "";
        setGone(true);
      });
    };

    init();
  }, []);

  if (gone) return null;

  return (
    <div
      ref={wrapRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      {/* Video — base layer */}
      <video
        autoPlay
        muted
        playsInline
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          pointerEvents: "none",
        }}
      >
        <source src="/hero.mp4" type="video/mp4" />
      </video>

      {/* Screen-blend white layer — white hides video, black text reveals it */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mixBlendMode: "screen",
          pointerEvents: "none",
        }}
      >
        <h1
          ref={textRef}
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontWeight: 900,
            fontSize: "clamp(4rem, 13vw, 14rem)",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            color: "#000000",
            lineHeight: 1,
            whiteSpace: "nowrap",
            transformOrigin: "center center",
            margin: 0,
          }}
        >
          CREEMOS
        </h1>
      </div>
    </div>
  );
}
