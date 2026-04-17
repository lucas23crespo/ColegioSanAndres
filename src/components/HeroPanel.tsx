"use client";

import { useEffect, useRef } from "react";

export default function HeroPanel() {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const init = async () => {
      const { gsap } = await import("gsap");
      if (!headingRef.current) return;
      const letters = headingRef.current.querySelectorAll(".letter");
      gsap.fromTo(
        letters,
        { y: 120, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.06, ease: "power4.out", delay: 0.3 }
      );
    };
    init();
  }, []);

  const word1 = "CONOCIDOS".split("").map((l, i) => (
    <span key={i} className="letter inline-block">{l}</span>
  ));

  return (
    <section className="h-panel relative flex flex-col overflow-hidden">

      {/* Full-screen video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ filter: "brightness(0.45)" }}
      >
        <source src="/hero.mp4" type="video/mp4" />
      </video>

      {/* Dark gradient overlay — heavier at bottom, lighter at top */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.6) 60%, rgba(0,0,0,0.8) 100%)",
        }}
      />

      {/* Content */}
      <div
        className="relative z-10 flex flex-col h-full"
        style={{ paddingLeft: "8vw", paddingRight: "8vw" }}
      >
        {/* Row 1: eyebrow */}
        <div style={{ paddingTop: "120px" }}>
          <p className="eyebrow" style={{ color: "rgba(255,255,255,0.6)", letterSpacing: "0.28em" }}>
            Creemos en jóvenes
          </p>
        </div>

        {/* Row 2: main content */}
        <div className="flex flex-col justify-center flex-1" style={{ paddingBottom: "60px" }}>
          <h1
            ref={headingRef}
            className="display-huge"
            style={{
              fontSize: "clamp(3rem, 7.5vw, 9rem)",
              lineHeight: 0.88,
              marginBottom: "0.3em",
              whiteSpace: "nowrap",
              color: "#ffffff",
            }}
          >
            {word1}
          </h1>

          <p
            className="hero-text-2 font-display italic"
            style={{
              fontSize: "clamp(1.6rem, 3.2vw, 3.8rem)",
              color: "rgba(255,255,255,0.85)",
              fontWeight: 400,
              letterSpacing: "0.03em",
              marginBottom: "2rem",
            }}
          >
            Formados. Inspirados.
          </p>

          <p
            className="hero-text-3 leading-relaxed"
            style={{
              fontFamily: "var(--font-dm), sans-serif",
              fontSize: "0.95rem",
              maxWidth: "420px",
              marginBottom: "3rem",
              color: "rgba(255,255,255,0.65)",
            }}
          >
            Una comunidad académica donde cada estudiante es conocido, formado e inspirado para liderar con propósito.
          </p>

          <div className="hero-text-4 flex items-center gap-5">
            <a href="#" className="btn-primary">
              Conocer más →
            </a>
            <a href="#" className="btn-white">
              Admisión 2025
            </a>
          </div>
        </div>

        {/* Row 3: scroll hint */}
        <div className="flex items-center gap-3" style={{ paddingBottom: "36px" }}>
          <div style={{ width: "32px", height: "1px", background: "rgba(255,255,255,0.4)" }} />
          <p
            style={{
              fontSize: "0.58rem",
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.45)",
              fontFamily: "var(--font-dm), sans-serif",
            }}
          >
            Desplaza para explorar →
          </p>
        </div>
      </div>
    </section>
  );
}
