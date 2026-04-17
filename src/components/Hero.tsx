"use client";

import { useEffect, useRef, useState } from "react";

const slides = [
  { word: "CONOCIDOS", sub: "Cada estudiante, profundamente conocido." },
  { word: "FORMADOS", sub: "Desarrollando el carácter que el mundo necesita." },
  { word: "INSPIRADOS", sub: "Descubriendo su pasión, su propósito, su camino." },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = (idx: number) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent(idx);
      setAnimating(false);
    }, 350);
  };

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => {
        const next = (prev + 1) % slides.length;
        return next;
      });
    }, 5000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);

  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1920&q=80')`,
        }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />

      {/* Violet radial glow */}
      <div className="absolute inset-0 glow-violet opacity-60 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Mission paragraph */}
        <p className="hero-animate hero-animate-delay-1 text-white/75 text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-8 font-[var(--font-inter)]">
          En Colegio San Andrés, cada estudiante es conocido, valorado y desafiado
          a alcanzar su máximo potencial. Formamos personas íntegras, curiosas y
          comprometidas con Chile y el mundo.
        </p>

        {/* Centerpiece word */}
        <div className="relative h-32 md:h-48 flex items-center justify-center">
          <h1
            key={current}
            className={`absolute font-display font-bold text-white tracking-widest uppercase
              text-6xl sm:text-8xl md:text-9xl leading-none transition-all duration-500
              ${animating ? "opacity-0 translate-y-4 scale-95" : "opacity-100 translate-y-0 scale-100"}`}
            style={{ textShadow: "0 0 80px rgba(108,59,255,0.5)" }}
          >
            {slides[current].word}
          </h1>
        </div>

        {/* Subtitle */}
        <p
          key={`sub-${current}`}
          className={`hero-animate hero-animate-delay-2 text-white/60 text-sm md:text-base tracking-wider uppercase mt-6 transition-all duration-500 ${
            animating ? "opacity-0" : "opacity-100"
          }`}
        >
          {slides[current].sub}
        </p>

        {/* CTAs */}
        <div className="hero-animate hero-animate-delay-3 flex items-center justify-center gap-4 mt-10">
          <a
            href="#admisiones"
            className="bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold px-8 py-3.5 rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(108,59,255,0.5)]"
          >
            Consultar admisión
          </a>
          <a
            href="#mision"
            className="border border-white/30 hover:border-white/70 text-white text-sm font-medium px-8 py-3.5 rounded-full transition-all duration-300 hover:bg-white/10"
          >
            Conocer más
          </a>
        </div>

        {/* Slide dots */}
        <div className="flex items-center justify-center gap-3 mt-10">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`transition-all duration-300 rounded-full ${
                i === current
                  ? "w-7 h-2 bg-violet-500"
                  : "w-2 h-2 bg-white/30 hover:bg-white/60"
              }`}
              aria-label={`Ir a slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-white/40 text-xs tracking-widest uppercase">Descubrir</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>
  );
}
