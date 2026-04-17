"use client";

import { useRef, useState } from "react";
import SlickSlider from "react-slick";
import type { Settings } from "react-slick";

const divisions = [
  {
    id: "kinder",
    label: "Kínder",
    ages: "4–6 años",
    description:
      "Un inicio cálido y estimulante. En kínder, los niños exploran el mundo a través del juego, el arte y la colaboración. Desarrollamos la curiosidad natural y las habilidades sociales que son la base de todo aprendizaje futuro.",
    features: ["Aprendizaje basado en juego", "Estimulación temprana bilingüe", "Espacios de exploración libre", "Nutrición integral"],
    image: "https://images.unsplash.com/photo-1534545492735-29c5b7de5439?w=800&q=80",
  },
  {
    id: "basica",
    label: "Básica",
    ages: "7–12 años",
    description:
      "Educación Básica sólida y activa. Construimos fundamentos académicos rigurosos mientras cultivamos la creatividad, el pensamiento crítico y los valores que guiarán a nuestros estudiantes toda la vida.",
    features: ["Metodología activa y por proyectos", "Primer idioma: inglés intensivo", "Programas de liderazgo estudiantil", "Actividades extracurriculares amplias"],
    image: "https://images.unsplash.com/photo-1588072432836-e10032774350?w=800&q=80",
  },
  {
    id: "media-inferior",
    label: "Media I",
    ages: "13–14 años",
    description:
      "Los años de Media Inferior son una etapa de autodescubrimiento y crecimiento acelerado. Ofrecemos un currículo desafiante, tutorías personalizadas y un entorno donde la identidad se forja con seguridad.",
    features: ["Pre-IB preparatorio", "Orientación vocacional temprana", "Liderazgo y servicio comunitario", "Desarrollo emocional y social"],
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80",
  },
  {
    id: "media-superior",
    label: "Media II",
    ages: "15–18 años",
    description:
      "Preparación universitaria de clase mundial. Nuestro programa de Bachillerato Internacional (IB) y el riguroso currículo de Media Superior preparan a nuestros estudiantes para las mejores universidades del mundo.",
    features: ["Programa IB Diploma", "Preparación PSU/PAES intensiva", "Mentorías con alumni universitarios", "Proyectos de investigación independiente"],
    image: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=800&q=80",
  },
];

export default function DivisionTabs() {
  const [active, setActive] = useState(0);
  const sliderRef = useRef<SlickSlider>(null);

  const settings: Settings = {
    dots: false,
    infinite: false,
    speed: 450,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    swipe: true,
    afterChange: (idx: number) => setActive(idx),
  };

  const goTo = (idx: number) => {
    setActive(idx);
    sliderRef.current?.slickGoTo(idx);
  };

  return (
    <section className="relative py-28 md:py-40 bg-[#07070e] overflow-hidden" id="divisiones">
      {/* Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[400px] bg-violet-700/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[300px] bg-blue-700/08 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Vision statement */}
        <div className="text-center mb-20" data-aos="fade-up">
          <span className="text-violet-400 text-xs font-semibold tracking-[0.3em] uppercase mb-3 block">
            Nuestra visión
          </span>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-white max-w-3xl mx-auto leading-tight">
            Un camino de
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-blue-400"> excelencia</span>
            <br />desde los inicios
          </h2>
          <p className="mt-6 text-white/50 text-base max-w-xl mx-auto leading-relaxed">
            Desde Kínder hasta Media Superior, acompañamos a cada estudiante en su
            viaje de formación con amor, rigor y propósito.
          </p>
        </div>

        {/* Division nav tabs */}
        <div
          className="flex flex-wrap justify-center gap-3 mb-12"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {divisions.map((d, i) => (
            <button
              key={d.id}
              onClick={() => goTo(i)}
              className={`flex flex-col items-center px-6 py-3 rounded-2xl border transition-all duration-300 ${
                active === i
                  ? "border-violet-500 bg-violet-600/15 text-white"
                  : "border-white/10 text-white/50 hover:border-white/25 hover:text-white/80"
              }`}
            >
              <span className="font-display font-bold text-base">{d.label}</span>
              <span className="text-xs opacity-60 mt-0.5">{d.ages}</span>
            </button>
          ))}
        </div>

        {/* Content slider */}
        <div data-aos="fade-up" data-aos-delay="150">
          <SlickSlider
            ref={sliderRef}
            {...settings}
          >
            {divisions.map((div) => (
              <div key={div.id} className="outline-none">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                  {/* Image */}
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3] order-2 lg:order-1">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={div.image}
                      alt={div.label}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/50 to-transparent" />
                    {/* Age badge */}
                    <div className="absolute top-5 left-5 bg-black/60 backdrop-blur-sm border border-white/15 rounded-full px-4 py-1.5">
                      <span className="text-white text-xs font-semibold">{div.ages}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="order-1 lg:order-2">
                    <h3 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
                      {div.label}
                    </h3>
                    <p className="text-white/65 text-base leading-relaxed mb-8">
                      {div.description}
                    </p>

                    {/* Feature list */}
                    <ul className="space-y-3 mb-8">
                      {div.features.map((f) => (
                        <li key={f} className="flex items-center gap-3 text-white/70 text-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>

                    <a
                      href={`#${div.id}`}
                      className="inline-flex items-center gap-3 bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700 text-white text-sm font-semibold px-8 py-3.5 rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(108,59,255,0.4)]"
                    >
                      Descubrir {div.label}
                      <span>→</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </SlickSlider>
        </div>
      </div>
    </section>
  );
}
