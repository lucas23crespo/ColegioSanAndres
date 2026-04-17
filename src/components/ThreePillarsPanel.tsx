"use client";

import { useState, useEffect, useRef } from "react";
import {
  ProgressSlider,
  SliderContent,
  SliderWrapper,
  SliderBtnGroup,
  SliderBtn,
  useProgressSliderContext,
} from "@/components/ui/progressive-carousel";

const pillars = [
  {
    value: "atletismo",
    eyebrow: "Cuerpo y mente",
    title: "CAMPEONES\nPOR DENTRO",
    body: "Más de 20 deportes, equipos competitivos y una cultura que enseña que ganar con integridad es la única victoria que vale.",
    cta: "Ver deportes",
    img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1800&q=80",
  },
  {
    value: "arte",
    eyebrow: "Expresión y creatividad",
    title: "EL ARTE\nNOS HACE\nHUMANOS",
    body: "Teatro, danza, música, artes visuales y diseño digital — espacios para que cada joven encuentre su voz y la comparta con el mundo.",
    cta: "Ver artes",
    img: "https://images.unsplash.com/photo-1460518451285-97b6aa326961?w=1800&q=80",
  },
  {
    value: "academico",
    eyebrow: "Rigor y curiosidad",
    title: "PREGUNTAS\nQUE ABREN\nMUNDOS",
    body: "Cursos avanzados, investigación, debates y proyectos reales que preparan a nuestros estudiantes para las mejores universidades de Chile y el mundo.",
    cta: "Vida académica",
    img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1800&q=80",
  },
];

// Reads the active slide from context and crossfades all backgrounds
function BackgroundLayer() {
  const { active } = useProgressSliderContext();
  return (
    <div className="absolute inset-0">
      {pillars.map((p) => (
        <div
          key={p.value}
          className="absolute inset-0"
          style={{
            backgroundImage: `url('${p.img}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.45)",
            opacity: active === p.value ? 1 : 0,
            transition: "opacity 0.8s ease",
          }}
        />
      ))}
    </div>
  );
}

export default function ThreePillarsPanel() {
  return (
    <section className="h-panel relative overflow-hidden">
      <ProgressSlider
        activeSlider="atletismo"
        duration={5000}
        className="w-full h-full"
      >
        {/* All backgrounds always mounted — crossfade via opacity only, no remount */}
        <BackgroundLayer />

        {/* Text overlay per slide */}
        <SliderContent className="absolute inset-0 pointer-events-none">
          {pillars.map((p) => (
            <SliderWrapper
              key={p.value}
              value={p.value}
              className="absolute inset-0 flex flex-col justify-end pointer-events-auto"
            >
              <div
                style={{
                  paddingLeft: "8vw",
                  paddingRight: "8vw",
                  paddingBottom: "160px",
                }}
              >
                <p
                  className="eyebrow"
                  style={{ color: "rgba(255,255,255,0.6)", marginBottom: "16px" }}
                >
                  {p.eyebrow}
                </p>
                <h2
                  className="font-display font-bold uppercase text-white"
                  style={{
                    fontSize: "clamp(3rem, 6vw, 7rem)",
                    lineHeight: 0.88,
                    letterSpacing: "0.06em",
                    whiteSpace: "pre-line",
                    marginBottom: "24px",
                  }}
                >
                  {p.title}
                </h2>
                <p
                  className="text-white/70 max-w-md leading-relaxed"
                  style={{
                    fontFamily: "var(--font-dm)",
                    fontSize: "0.9rem",
                    marginBottom: "32px",
                  }}
                >
                  {p.body}
                </p>
                <a
                  href="#"
                  style={{
                    fontFamily: "var(--font-dm)",
                    fontSize: "0.62rem",
                    fontWeight: 700,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "#ffffff",
                    borderBottom: "1.5px solid rgba(255,255,255,0.5)",
                    paddingBottom: "3px",
                    display: "inline-block",
                    textDecoration: "none",
                  }}
                >
                  {p.cta} →
                </a>
              </div>
            </SliderWrapper>
          ))}
        </SliderContent>

        {/* Bottom nav */}
        <SliderBtnGroup className="absolute left-0 right-0 flex justify-center gap-16 [bottom:60px]">
          {pillars.map((p) => (
            <SliderBtn
              key={p.value}
              value={p.value}
              className="text-center px-8 py-4 border-t border-white/20 transition-opacity duration-300"
              progressBarClass="top-0 h-[2px] bg-white"
            >
              <span
                className="font-display font-bold uppercase text-white block text-center"
                style={{ fontSize: "0.72rem", letterSpacing: "0.22em", marginTop: "12px" }}
              >
                {p.value === "atletismo" ? "Atletismo" : p.value === "arte" ? "Arte" : "Académico"}
              </span>
            </SliderBtn>
          ))}
        </SliderBtnGroup>
      </ProgressSlider>
    </section>
  );
}
