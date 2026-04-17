"use client";

import { useState } from "react";
import { ChevronDown, Award } from "lucide-react";

const awards = [
  { year: "2024", label: "Mejor Colegio Privado de la Región Metropolitana" },
  { year: "2023", label: "Excelencia Académica — SIMCE Top 5% Nacional" },
  { year: "2022", label: "Premio Nacional de Innovación Educativa" },
];

export default function Credibility() {
  const [open, setOpen] = useState(false);

  return (
    <section className="relative py-28 md:py-40 bg-[#080810] overflow-hidden">
      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-violet-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center">
        {/* Award badge */}
        <div
          className="inline-flex items-center gap-3 bg-violet-600/10 border border-violet-500/20 rounded-full px-5 py-2.5 mb-8"
          data-aos="fade-up"
        >
          <Award size={16} className="text-violet-400" />
          <span className="text-violet-300 text-sm font-medium">Reconocimiento nacional</span>
        </div>

        {/* Headline */}
        <h2
          className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          El mejor colegio privado
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-blue-400">
            de Santiago de Chile
          </span>
        </h2>

        {/* Supporting paragraph */}
        <p
          className="text-white/60 text-lg leading-relaxed max-w-2xl mx-auto"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Durante más de 40 años, Colegio San Andrés ha formado líderes íntegros que
          transforman Chile y el mundo. Nuestro compromiso con la excelencia académica y
          el desarrollo humano nos ha posicionado como referente de la educación privada en el país.
        </p>

        {/* Expandable section */}
        <div
          className={`expandable-content mt-4 ${open ? "open" : ""}`}
          aria-hidden={!open}
          data-aos="fade-up"
          data-aos-delay="250"
        >
          <div className="pt-4 space-y-4">
            <p className="text-white/50 text-base leading-relaxed max-w-2xl mx-auto">
              Contamos con acreditación internacional IB (Bachillerato Internacional) y
              reconocimiento del Ministerio de Educación de Chile. Nuestros estudiantes ingresan
              a las mejores universidades del país y del extranjero, con una tasa de admisión
              universitaria del 98%.
            </p>
            {/* Awards list */}
            <div className="flex flex-col gap-3 mt-6 max-w-lg mx-auto text-left">
              {awards.map((a) => (
                <div key={a.year} className="flex items-center gap-4 bg-white/04 border border-white/08 rounded-xl px-5 py-3">
                  <span className="text-violet-400 text-sm font-bold shrink-0">{a.year}</span>
                  <span className="text-white/70 text-sm">{a.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Read more button */}
        <button
          onClick={() => setOpen(!open)}
          className="inline-flex items-center gap-2 mt-8 text-violet-400 hover:text-violet-300 text-sm font-semibold transition-colors duration-200 group"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          {open ? "Mostrar menos" : "Leer más"}
          <ChevronDown
            size={16}
            className={`transition-transform duration-350 ${open ? "rotate-180" : ""}`}
          />
        </button>

        {/* Stat row */}
        <div
          className="grid grid-cols-3 gap-6 mt-16 max-w-2xl mx-auto"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          {[
            { value: "40+", label: "Años de excelencia" },
            { value: "98%", label: "Admisión universitaria" },
            { value: "1.200", label: "Estudiantes activos" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-4xl font-bold text-white mb-1">{s.value}</div>
              <div className="text-white/40 text-xs tracking-wide uppercase">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
