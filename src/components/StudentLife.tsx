"use client";

import { useRef } from "react";
import SlickSlider from "react-slick";
import type { Settings } from "react-slick";

const photos = [
  { src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80", caption: "Laboratorios de Ciencias" },
  { src: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&q=80", caption: "Clases al aire libre" },
  { src: "https://images.unsplash.com/photo-1540479859555-17af45c78602?w=800&q=80", caption: "Actividades deportivas" },
  { src: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800&q=80", caption: "Talleres de arte" },
  { src: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80", caption: "Biblioteca y estudio" },
  { src: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&q=80", caption: "Vida en comunidad" },
];

export default function StudentLife() {
  const sliderRef = useRef<SlickSlider>(null);

  const settings: Settings = {
    dots: true,
    infinite: true,
    speed: 450,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3200,
    pauseOnHover: true,
    arrows: false,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section className="relative py-28 md:py-40 bg-[#0a0a0f] overflow-hidden">
      {/* Glow */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-blue-600/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6" data-aos="fade-up">
          <div>
            <span className="text-blue-400 text-xs font-semibold tracking-[0.3em] uppercase mb-3 block">
              Dentro del colegio
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight">
              Vida estudiantil
            </h2>
          </div>
          <p className="text-white/50 text-sm max-w-xs leading-relaxed">
            Un entorno vibrante donde los estudiantes crecen, crean y se conectan.
          </p>
        </div>

        {/* Slider */}
        <div className="relative pb-12" data-aos="fade-up" data-aos-delay="100">
          <SlickSlider ref={sliderRef} {...settings}>
            {photos.map((photo) => (
              <div key={photo.src} className="px-3 focus:outline-none">
                <div className="group relative rounded-2xl overflow-hidden aspect-[4/3]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-350">
                    <span className="text-white text-sm font-medium">{photo.caption}</span>
                  </div>
                  {/* Border glow */}
                  <div className="absolute inset-0 rounded-2xl border border-white/08 group-hover:border-blue-500/30 transition-colors duration-400" />
                </div>
              </div>
            ))}
          </SlickSlider>

          {/* Custom navigation */}
          <div className="flex justify-center gap-4 mt-14">
            <button
              onClick={() => sliderRef.current?.slickPrev()}
              className="w-12 h-12 rounded-full border border-white/20 hover:border-violet-500 hover:bg-violet-600 flex items-center justify-center text-white transition-all duration-300"
              aria-label="Anterior"
            >
              ←
            </button>
            <button
              onClick={() => sliderRef.current?.slickNext()}
              className="w-12 h-12 rounded-full border border-white/20 hover:border-violet-500 hover:bg-violet-600 flex items-center justify-center text-white transition-all duration-300"
              aria-label="Siguiente"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
