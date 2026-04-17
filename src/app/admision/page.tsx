"use client";

import PageLayout from "@/components/PageLayout";
import { useEffect, useState } from "react";

const steps = [
  { num: "01", title: "Solicitud en línea", body: "Completa el formulario de postulación en nuestro portal digital. Adjunta los documentos requeridos y el pago de derechos de postulación." },
  { num: "02", title: "Evaluación académica", body: "El estudiante rinde una evaluación de habilidades y conocimientos acorde a su nivel. No es un examen de selección, sino un diagnóstico formativo." },
  { num: "03", title: "Entrevista familiar", body: "Una reunión con el equipo directivo para conocerse mutuamente. Valoramos el proyecto de vida familiar y la afinidad con nuestros principios." },
  { num: "04", title: "Resolución y matrícula", body: "Notificamos la decisión en un plazo de 10 días hábiles. De ser aceptado, tienes 5 días para confirmar la matrícula y asegurar tu cupo." },
];

const niveles = [
  { name: "Kínder", ages: "5–6 años", desc: "Inicio del camino escolar con énfasis en el juego, la socialización y el desarrollo de habilidades tempranas de lectoescritura y lógica matemática." },
  { name: "Básica", ages: "6–14 años", desc: "Ocho años de formación integral que combinan el currículo MINEDUC con proyectos de innovación, inglés intensivo y actividades extraprogramáticas." },
  { name: "Media", ages: "14–18 años", desc: "Preparación universitaria de excelencia. Electivos avanzados, orientación vocacional y un historial de 98% de ingreso a las mejores universidades del país." },
];

const faqs = [
  { q: "¿Cuándo abre el proceso de admisión?", a: "El proceso abre en marzo de cada año para el año académico siguiente. Las postulaciones se reciben hasta junio con cupos limitados." },
  { q: "¿Existe lista de espera?", a: "Sí. Cuando los cupos de un nivel están completos, los postulantes calificados entran automáticamente a lista de espera y son contactados ante disponibilidad." },
  { q: "¿Hay becas o beneficios arancelarios?", a: "Contamos con un programa de becas por mérito académico y por necesidad socioeconómica. Los formularios están disponibles junto con la postulación." },
  { q: "¿Aceptan traslados desde otros colegios?", a: "Sí, evaluamos traslados en todos los niveles según disponibilidad de cupos. El proceso es el mismo: evaluación, entrevista y resolución." },
];

const fechas = [
  { periodo: "Marzo – Junio", evento: "Apertura de postulaciones" },
  { periodo: "Abril – Julio", evento: "Evaluaciones y entrevistas" },
  { periodo: "Agosto", evento: "Notificación de resultados" },
  { periodo: "Agosto – Septiembre", evento: "Confirmación de matrícula" },
  { periodo: "Octubre", evento: "Lista de espera activa" },
  { periodo: "Marzo siguiente", evento: "Inicio del año escolar" },
];

export default function AdmisionPage() {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const [hoveredNivel, setHoveredNivel] = useState<number | null>(null);

  useEffect(() => {
    const init = async () => {
      const AOS = (await import("aos")).default;
      await import("aos/dist/aos.css");
      AOS.init({ duration: 700, easing: "ease-out", once: true, offset: 60 });
    };
    init();
  }, []);

  return (
    <PageLayout>
      {/* ── HERO ── */}
      <section
        className="relative flex items-end overflow-hidden"
        style={{ height: "90vh" }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1800&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.38)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 60%)" }}
        />
        <div className="relative z-10 w-full" style={{ paddingLeft: "8vw", paddingRight: "8vw", paddingBottom: "80px" }}>
          <p className="eyebrow" style={{ color: "rgba(255,255,255,0.55)", marginBottom: "16px" }}>Proceso 2025</p>
          <h1
            className="font-display font-bold uppercase text-white"
            style={{ fontSize: "clamp(3.5rem, 8vw, 9rem)", lineHeight: 0.88, letterSpacing: "0.05em" }}
          >
            ADMISIÓN
            <br />
            <span style={{ color: "#762123" }}>SAN ANDRÉS</span>
          </h1>
        </div>
      </section>

      {/* ── INTRO ── */}
      <section style={{ background: "#f8f4ef", padding: "100px 8vw" }}>
        <div className="max-w-screen-xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div data-aos="fade-up">
            <p className="eyebrow mb-4">Bienvenida</p>
            <h2 className="display-heading mb-8" style={{ fontSize: "clamp(2rem, 3.5vw, 4rem)" }}>
              UN LUGAR PARA
              <br />
              <span style={{ color: "#762123" }}>TU FAMILIA</span>
            </h2>
            <p className="leading-relaxed mb-6" style={{ fontFamily: "var(--font-dm)", fontSize: "1rem", color: "rgba(26,26,26,0.7)", maxWidth: "480px" }}>
              Unirse al Colegio San Andrés es comenzar un camino de formación que deja huella. Buscamos familias comprometidas con la educación integral, que compartan nuestra visión de una comunidad basada en valores, excelencia y servicio.
            </p>
            <p className="leading-relaxed" style={{ fontFamily: "var(--font-dm)", fontSize: "1rem", color: "rgba(26,26,26,0.7)", maxWidth: "480px" }}>
              Nuestro proceso de admisión está diseñado para conocerse mutuamente — no para filtrar, sino para asegurar que cada estudiante encuentre en San Andrés el mejor lugar para crecer.
            </p>
          </div>
          <div data-aos="fade-up" data-aos-delay="150">
            <div
              style={{
                aspectRatio: "4/3",
                overflow: "hidden",
                backgroundImage: "url('https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=900&q=80')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          </div>
        </div>
      </section>

      {/* ── PROCESO ── */}
      <section id="proceso" style={{ background: "#ffffff", padding: "100px 8vw" }}>
        <div className="max-w-screen-xl mx-auto">
          <div data-aos="fade-up" style={{ marginBottom: "64px" }}>
            <p className="eyebrow mb-4">Cómo postular</p>
            <h2 className="display-heading" style={{ fontSize: "clamp(2rem, 3.5vw, 4rem)" }}>
              PROCESO DE
              <br /><span style={{ color: "#762123" }}>ADMISIÓN</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0">
            {steps.map((s, i) => {
              const active = hoveredStep === i;
              const base = i % 2 === 0 ? "#1a1a1a" : "#762123";
              const bright = i % 2 === 0 ? "#762123" : "#1a1a1a";
              return (
                <div
                  key={s.num}
                  data-aos="fade-up"
                  data-aos-delay={String(i * 80)}
                  onMouseEnter={() => setHoveredStep(i)}
                  onMouseLeave={() => setHoveredStep(null)}
                  style={{
                    padding: "48px 36px",
                    background: active ? bright : base,
                    position: "relative",
                    transform: active ? "scale(1.04)" : "scale(1)",
                    zIndex: active ? 2 : 1,
                    transition: "background 0.35s ease, transform 0.35s cubic-bezier(0.25,0.46,0.45,0.94)",
                    cursor: "default",
                  }}
                >
                  <p
                    className="font-display font-bold"
                    style={{
                      fontSize: "4rem",
                      color: active ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.08)",
                      lineHeight: 1,
                      marginBottom: "24px",
                      transition: "color 0.35s",
                    }}
                  >
                    {s.num}
                  </p>
                  <h3
                    className="font-display font-bold uppercase text-white mb-4"
                    style={{
                      fontSize: "1.1rem",
                      letterSpacing: "0.06em",
                      opacity: active ? 1 : 0.85,
                      transition: "opacity 0.35s",
                    }}
                  >
                    {s.title}
                  </h3>
                  <p style={{
                    fontFamily: "var(--font-dm)",
                    fontSize: "0.88rem",
                    color: active ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.65)",
                    lineHeight: 1.75,
                    transition: "color 0.35s",
                  }}>
                    {s.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── NIVELES ── */}
      <section style={{ background: "#f8f4ef", padding: "100px 8vw" }}>
        <div className="max-w-screen-xl mx-auto">
          <div data-aos="fade-up" style={{ marginBottom: "64px" }}>
            <p className="eyebrow mb-4">Dónde encaja tu hijo</p>
            <h2 className="display-heading" style={{ fontSize: "clamp(2rem, 3.5vw, 4rem)" }}>
              NIVELES
              <br /><span style={{ color: "#762123" }}>EDUCATIVOS</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {niveles.map((n, i) => {
              const active = hoveredNivel === i;
              return (
                <div
                  key={n.name}
                  data-aos="fade-up"
                  data-aos-delay={String(i * 100)}
                  onMouseEnter={() => setHoveredNivel(i)}
                  onMouseLeave={() => setHoveredNivel(null)}
                  style={{
                    background: active ? "#1a1a1a" : "white",
                    padding: "48px 36px",
                    transform: active ? "scale(1.03) translateY(-6px)" : "scale(1) translateY(0)",
                    boxShadow: active ? "0 24px 60px rgba(0,0,0,0.18)" : "0 0 0 rgba(0,0,0,0)",
                    transition: "background 0.35s ease, transform 0.35s cubic-bezier(0.25,0.46,0.45,0.94), box-shadow 0.35s ease",
                    cursor: "default",
                    zIndex: active ? 2 : 1,
                    position: "relative",
                  }}
                >
                  <p
                    className="font-display font-bold"
                    style={{
                      fontSize: "3.5rem",
                      color: active ? "#fff" : "#762123",
                      lineHeight: 1,
                      marginBottom: "8px",
                      transition: "color 0.35s",
                    }}
                  >
                    {n.name}
                  </p>
                  <p style={{
                    fontFamily: "var(--font-dm)",
                    fontSize: "0.72rem",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: active ? "rgba(255,255,255,0.4)" : "rgba(26,26,26,0.4)",
                    marginBottom: "24px",
                    transition: "color 0.35s",
                  }}>
                    {n.ages}
                  </p>
                  <p style={{
                    fontFamily: "var(--font-dm)",
                    fontSize: "0.9rem",
                    color: active ? "rgba(255,255,255,0.75)" : "rgba(26,26,26,0.65)",
                    lineHeight: 1.75,
                    transition: "color 0.35s",
                  }}>
                    {n.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FECHAS ── */}
      <section style={{ background: "#1a1a1a", padding: "100px 8vw" }}>
        <div className="max-w-screen-xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <div data-aos="fade-up">
            <p className="eyebrow mb-4" style={{ color: "rgba(255,255,255,0.4)" }}>Calendario</p>
            <h2 className="font-display font-bold uppercase text-white" style={{ fontSize: "clamp(2rem, 3.5vw, 4rem)", lineHeight: 0.9, marginBottom: "48px" }}>
              FECHAS
              <br /><span style={{ color: "#762123" }}>IMPORTANTES</span>
            </h2>
            <div>
              {fechas.map((f, i) => (
                <div
                  key={f.evento}
                  data-aos="fade-up"
                  data-aos-delay={String(i * 60)}
                  style={{
                    display: "flex",
                    gap: "32px",
                    paddingTop: "24px",
                    paddingBottom: "24px",
                    borderBottom: "1px solid rgba(255,255,255,0.08)",
                    alignItems: "baseline",
                  }}
                >
                  <span style={{ fontFamily: "var(--font-dm)", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#762123", minWidth: "140px" }}>
                    {f.periodo}
                  </span>
                  <span style={{ fontFamily: "var(--font-dm)", fontSize: "0.95rem", color: "rgba(255,255,255,0.7)" }}>
                    {f.evento}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div data-aos="fade-up" data-aos-delay="150">
            <p className="eyebrow mb-4" style={{ color: "rgba(255,255,255,0.4)" }}>Documentos</p>
            <h3 className="font-display font-bold uppercase text-white mb-8" style={{ fontSize: "1.6rem", letterSpacing: "0.04em" }}>
              QUÉ NECESITAS
            </h3>
            {[
              "Certificado de nacimiento del estudiante",
              "Últimas 2 libretas de notas (o informe de evaluación)",
              "Carta de presentación de apoderado",
              "Fotocopia de cédula de identidad del apoderado",
              "Comprobante de pago de derechos ($35.000)",
              "Ficha de salud del estudiante",
            ].map((doc, i) => (
              <div
                key={doc}
                style={{
                  display: "flex",
                  gap: "16px",
                  marginBottom: "16px",
                  alignItems: "flex-start",
                }}
              >
                <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#762123", marginTop: "8px", flexShrink: 0 }} />
                <p style={{ fontFamily: "var(--font-dm)", fontSize: "0.9rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.6 }}>{doc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ background: "#ffffff", padding: "100px 8vw" }}>
        <div className="max-w-screen-xl mx-auto">
          <div data-aos="fade-up" style={{ marginBottom: "64px" }}>
            <p className="eyebrow mb-4">Preguntas frecuentes</p>
            <h2 className="display-heading" style={{ fontSize: "clamp(2rem, 3.5vw, 4rem)" }}>
              DUDAS
              <br /><span style={{ color: "#762123" }}>FRECUENTES</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            {faqs.map((f, i) => (
              <div
                key={f.q}
                data-aos="fade-up"
                data-aos-delay={String((i % 2) * 100)}
                style={{
                  padding: "48px 40px",
                  borderBottom: "1px solid rgba(26,26,26,0.1)",
                  borderRight: i % 2 === 0 ? "1px solid rgba(26,26,26,0.1)" : "none",
                }}
              >
                <h3 className="font-display font-bold" style={{ fontSize: "1.05rem", color: "#1a1a1a", marginBottom: "16px", lineHeight: 1.3 }}>
                  {f.q}
                </h3>
                <p style={{ fontFamily: "var(--font-dm)", fontSize: "0.9rem", color: "rgba(26,26,26,0.6)", lineHeight: 1.75 }}>
                  {f.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: "#762123", padding: "100px 8vw", textAlign: "center" }}>
        <p className="eyebrow mb-6" style={{ color: "rgba(255,255,255,0.5)" }}>¿Listo para comenzar?</p>
        <h2 className="font-display font-bold uppercase text-white" style={{ fontSize: "clamp(2.5rem, 5vw, 6rem)", lineHeight: 0.9, marginBottom: "40px" }}>
          POSTULA
          <br />AHORA
        </h2>
        <p style={{ fontFamily: "var(--font-dm)", fontSize: "1rem", color: "rgba(255,255,255,0.75)", maxWidth: "480px", margin: "0 auto 40px" }}>
          Cupos limitados. Inicia tu postulación hoy y asegura el futuro de tu hijo en una comunidad de excelencia.
        </p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <a href="#proceso" className="btn-white">Ver proceso →</a>
          <a href="/comunidad" style={{
            fontFamily: "var(--font-dm)",
            fontSize: "0.72rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.7)",
            textDecoration: "underline",
            textUnderlineOffset: "4px",
          }}>
            Conocer la comunidad
          </a>
        </div>
      </section>
    </PageLayout>
  );
}
