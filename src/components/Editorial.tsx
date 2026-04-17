"use client";

import { useState, useRef } from "react";
import SlickSlider from "react-slick";
import type { Settings } from "react-slick";

const modules = [
  {
    micro: "Conoce más sobre /",
    title: "NUESTRA MISIÓN",
    body: "En Colegio San Andrés creemos que cada estudiante lleva en sí un potencial único. Nuestra misión es crear un ambiente donde ese potencial florezca — académica, artística y personalmente.",
    extra:
      "Nuestra comunidad está conformada por más de 200 educadores comprometidos con la excelencia y el desarrollo integral. Trabajamos con metodologías activas, aprendizaje basado en proyectos y tutoría personalizada para que ningún estudiante quede atrás.",
    href: "#mision",
    cta: "Conocer nuestra misión",
  },
  {
    micro: "Fundamento de nuestra comunidad /",
    title: "EL CÓDIGO DE HONOR",
    body: "La integridad no es negociable. Nuestro Código de Honor define quiénes somos: una comunidad donde la honestidad, el respeto y la responsabilidad son el estándar de cada día.",
    extra:
      "Los estudiantes firman el Código de Honor al ingresar y lo renuevan cada año como compromiso con la comunidad. Este pacto forma ciudadanos éticos que lideran con ejemplo en la universidad y la vida adulta.",
    href: "#honor",
    cta: "Leer el Código de Honor",
  },
  {
    micro: "Una educación completa /",
    title: "DESCUBRE TUS PASIONES",
    body: "Más allá del currículo, ofrecemos más de 60 actividades extracurriculares — desde robótica y modelo ONU hasta teatro, jazz y atletismo de alto rendimiento.",
    extra:
      "Creemos que el aprendizaje ocurre también en la cancha, el escenario y el taller. Nuestras actividades complementarias están diseñadas para que cada estudiante encuentre su voz, su talento y su comunidad dentro del colegio.",
    href: "#pasiones",
    cta: "Ver todas las actividades",
  },
];

export default function Editorial() {
  const [expanded, setExpanded] = useState<number | null>(null);
  const sliderRef = useRef<SlickSlider>(null);
  const [current, setCurrent] = useState(0);

  const settings: Settings = {
    dots: false,
    infinite: false,
    speed: 450,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    fade: false,
    afterChange: (idx: number) => {
      setCurrent(idx);
      setExpanded(null);
    },
  };

  return (
    <section className="relative py-28 md:py-40 bg-[#08080f] overflow-hidden" id="mision">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[500px] bg-violet-700/08 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image panel */}
          <div className="relative" data-aos="fade-right">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1564428994298-ffba9e4c3fdb?w=800&q=80"
                alt="Estudiantes en clase"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/50 to-transparent" />
              {/* Floating accent */}
              <div className="absolute top-6 left-6 bg-violet-600/90 backdrop-blur-sm rounded-xl px-4 py-2">
                <span className="text-white text-xs font-semibold tracking-wider uppercase">San Andrés</span>
              </div>
            </div>
            {/* Decorative squares */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 border border-violet-500/20 rounded-xl" />
            <div className="absolute -bottom-3 -right-3 w-16 h-16 bg-violet-600/10 rounded-xl" />
          </div>

          {/* Right: Slider */}
          <div data-aos="fade-left" data-aos-delay="100">
            {/* Nav tabs */}
            <div className="flex gap-2 mb-8 flex-wrap">
              {modules.map((m, i) => (
                <button
                  key={i}
                  onClick={() => {
                    sliderRef.current?.slickGoTo?.(i);
                  }}
                  className={`text-xs font-semibold px-4 py-2 rounded-full border transition-all duration-200 ${
                    current === i
                      ? "border-violet-500 bg-violet-600/20 text-violet-300"
                      : "border-white/15 text-white/40 hover:text-white/70 hover:border-white/30"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </button>
              ))}
            </div>

            <SlickSlider
              ref={sliderRef}
              {...settings}
            >
              {modules.map((mod, i) => (
                <div key={i} className="outline-none">
                  {/* Micro heading */}
                  <p className="text-white/40 text-xs font-semibold tracking-[0.25em] uppercase mb-3">
                    {mod.micro}
                  </p>

                  {/* Big title */}
                  <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
                    {mod.title}
                  </h2>

                  {/* Body */}
                  <p className="text-white/65 text-base leading-relaxed mb-4">
                    {mod.body}
                  </p>

                  {/* Expandable */}
                  <div className={`expandable-content ${expanded === i ? "open" : ""}`}>
                    <p className="text-white/50 text-sm leading-relaxed pb-4">
                      {mod.extra}
                    </p>
                  </div>

                  {/* Expand toggle */}
                  <button
                    onClick={() => setExpanded(expanded === i ? null : i)}
                    className="text-violet-400 hover:text-violet-300 text-sm font-semibold transition-colors duration-200 flex items-center gap-2 mb-6"
                  >
                    {expanded === i ? "Leer menos" : "Leer más"}
                    <span className={`transition-transform duration-300 ${expanded === i ? "rotate-180" : ""}`}>↓</span>
                  </button>

                  {/* CTA */}
                  <a
                    href={mod.href}
                    className="inline-flex items-center gap-2 border border-white/20 hover:border-violet-500/60 hover:bg-violet-600/10 text-white text-sm font-medium px-6 py-3 rounded-full transition-all duration-300"
                  >
                    {mod.cta}
                    <span>→</span>
                  </a>
                </div>
              ))}
            </SlickSlider>

            {/* Prev / Next */}
            <div className="flex gap-3 mt-8">
              <button
                onClick={() => sliderRef.current?.slickPrev()}
                disabled={current === 0}
                className="w-10 h-10 rounded-full border border-white/20 hover:border-violet-500 hover:bg-violet-600/20 flex items-center justify-center text-white text-sm transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                ←
              </button>
              <button
                onClick={() => sliderRef.current?.slickNext()}
                disabled={current === modules.length - 1}
                className="w-10 h-10 rounded-full border border-white/20 hover:border-violet-500 hover:bg-violet-600/20 flex items-center justify-center text-white text-sm transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
