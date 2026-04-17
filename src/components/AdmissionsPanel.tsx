"use client";

import { useState } from "react";

const steps = [
  {
    num: "01",
    label: "Solicitud en línea",
    body: "Completa el formulario de postulación en nuestro portal con los datos del estudiante y la familia.",
  },
  {
    num: "02",
    label: "Visita al colegio",
    body: "Conoce nuestras instalaciones, conversa con profesores y descubre la comunidad San Andrés en persona.",
  },
  {
    num: "03",
    label: "Evaluación",
    body: "El estudiante participa en una jornada de evaluación académica y de carácter con nuestro equipo.",
  },
  {
    num: "04",
    label: "Bienvenida",
    body: "Recibe la carta de admisión y únete a la comunidad que formará a tu hijo para toda la vida.",
  },
];

export default function AdmissionsPanel() {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  return (
    <section className="h-panel relative flex flex-col overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1525921429624-479b6a26d84d?w=1800&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "brightness(0.28)",
        }}
      />

      {/* Content wrapper — full height, 3 rows */}
      <div
        className="relative z-10 flex flex-col h-full"
        style={{ paddingLeft: "8vw", paddingRight: "8vw" }}
      >

        {/* ── Row 1: top eyebrow ── */}
        <div style={{ paddingTop: "110px" }}>
          <p className="eyebrow" style={{ color: "rgba(255,255,255,0.45)", letterSpacing: "0.3em" }}>
            Proceso de admisión 2025
          </p>
        </div>

        {/* ── Row 2: main heading + CTAs — vertically centered ── */}
        <div className="flex-1 flex flex-col justify-center" style={{ paddingBottom: "40px" }}>
          <h2
            className="font-display font-bold uppercase text-white"
            style={{
              fontSize: "clamp(3.5rem, 7vw, 8rem)",
              lineHeight: 0.88,
              letterSpacing: "0.05em",
              marginBottom: "40px",
            }}
          >
            ÚNETE A
            <br />
            <span style={{ color: "#762123" }}>SAN</span>
            <br />
            ANDRÉS
          </h2>

          <p
            className="text-white/60 max-w-sm leading-relaxed"
            style={{ fontFamily: "var(--font-dm)", fontSize: "0.9rem", marginBottom: "36px" }}
          >
            Cupos limitados para 2025. Comienza el proceso hoy y forma parte de una comunidad que transforma vidas.
          </p>

          <div className="flex items-center gap-4">
            <a href="#" className="btn-primary">
              Postular ahora →
            </a>
            <a href="#" className="btn-white">
              Agendar visita
            </a>
          </div>
        </div>

        {/* ── Row 3: 4 steps ── */}
        <div
          className="grid grid-cols-4"
          style={{ paddingBottom: "40px", borderTop: "1px solid rgba(255,255,255,0.15)" }}
        >
          {steps.map((s, i) => {
            const active = hoveredStep === i;
            return (
              <div
                key={s.num}
                onMouseEnter={() => setHoveredStep(i)}
                onMouseLeave={() => setHoveredStep(null)}
                style={{
                  padding: "24px 20px",
                  borderTop: active ? "3px solid #762123" : "3px solid transparent",
                  borderRight: i < 3 ? "1px solid rgba(255,255,255,0.08)" : "none",
                  background: active ? "#762123" : "transparent",
                  transition: "background 0.35s ease, border-color 0.35s ease",
                  cursor: "default",
                  marginTop: "-1px",
                }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="font-display font-bold"
                    style={{
                      fontSize: "0.62rem",
                      color: active ? "rgba(255,255,255,0.6)" : "#762123",
                      letterSpacing: "0.12em",
                      transition: "color 0.35s",
                    }}
                  >
                    {s.num}
                  </span>
                  <div style={{ flex: 1, height: "1px", background: active ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.1)", transition: "background 0.35s" }} />
                </div>
                <p
                  className="font-display font-bold uppercase"
                  style={{
                    fontSize: "0.78rem",
                    letterSpacing: "0.12em",
                    marginBottom: "10px",
                    color: "#fff",
                    transition: "opacity 0.35s",
                    opacity: active ? 1 : 0.7,
                  }}
                >
                  {s.label}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-dm)",
                    fontSize: "0.75rem",
                    color: active ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.35)",
                    lineHeight: 1.7,
                    transition: "color 0.35s",
                  }}
                >
                  {s.body}
                </p>
              </div>
            );
          })}
        </div>

        {/* ── Footer strip ── */}
        <div
          className="flex items-center justify-between border-t"
          style={{
            borderColor: "rgba(255,255,255,0.1)",
            paddingTop: "18px",
            paddingBottom: "24px",
          }}
        >
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div
              className="w-7 h-7 flex items-center justify-center"
              style={{ background: "#762123" }}
            >
              <span className="text-white font-display font-bold" style={{ fontSize: "0.6rem" }}>SA</span>
            </div>
            <span
              className="font-display font-bold uppercase text-white/50"
              style={{ fontSize: "0.6rem", letterSpacing: "0.2em" }}
            >
              Colegio San Andrés
            </span>
          </div>

          {/* Contact */}
          <div
            className="flex items-center gap-6 text-white/35"
            style={{ fontFamily: "var(--font-dm)", fontSize: "0.62rem", letterSpacing: "0.06em" }}
          >
            <span>+56 2 2345 6789</span>
            <span>admision@sanandres.cl</span>
            <span>Las Condes, Santiago</span>
          </div>

          {/* Social */}
          <div className="flex items-center gap-5">
            {["IG", "FB", "LI", "YT"].map((s) => (
              <a
                key={s}
                href="#"
                className="text-white/30 hover:text-white transition-colors"
                style={{
                  fontFamily: "var(--font-dm)",
                  fontSize: "0.58rem",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                }}
              >
                {s}
              </a>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
