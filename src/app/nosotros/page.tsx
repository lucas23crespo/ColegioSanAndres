"use client";

import PageLayout from "@/components/PageLayout";
import { useEffect } from "react";

const stats = [
  { num: "45+", label: "Años de excelencia" },
  { num: "1.200", label: "Estudiantes activos" },
  { num: "98%", label: "Ingreso universitario" },
  { num: "120+", label: "Docentes titulados" },
];

const timeline = [
  { year: "1979", title: "Fundación", body: "Colegio San Andrés abre sus puertas en Las Condes con 80 estudiantes y una visión clara: formar personas íntegras para el Chile del futuro." },
  { year: "1995", title: "Expansión académica", body: "Incorporamos los programas de Media Superior con enfoque universitario y lanzamos nuestro primer intercambio internacional con instituciones en Canadá y España." },
  { year: "2005", title: "Certificación internacional", body: "Obtuvimos la certificación de excelencia académica del MINEDUC y nos convertimos en referente de innovación pedagógica en la Región Metropolitana." },
  { year: "2015", title: "Campus renovado", body: "Inauguramos las nuevas instalaciones: laboratorios de ciencias, teatro, canchas profesionales y el centro de artes que hoy alberga más de 400 alumnos por semestre." },
  { year: "2024", title: "Hoy", body: "Más de 1.200 estudiantes, 120 docentes de excelencia y una comunidad de más de 8.000 egresados que lideran en Chile y el mundo." },
];

const team = [
  { name: "Dra. Carolina Fuentes", role: "Directora General", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80" },
  { name: "Prof. Andrés Moya", role: "Director Académico", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80" },
  { name: "Mg. Valentina Ríos", role: "Directora de Formación", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80" },
  { name: "Prof. Felipe Torres", role: "Director de Comunidad", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
];

export default function NosotrosPage() {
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
            backgroundImage: "url('https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1800&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.4)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)" }}
        />
        <div className="relative z-10 w-full" style={{ paddingLeft: "8vw", paddingRight: "8vw", paddingBottom: "80px" }}>
          <p className="eyebrow" style={{ color: "rgba(255,255,255,0.55)", marginBottom: "16px" }}>Desde 1979</p>
          <h1
            className="font-display font-bold uppercase text-white"
            style={{ fontSize: "clamp(3.5rem, 8vw, 9rem)", lineHeight: 0.88, letterSpacing: "0.05em" }}
          >
            QUIÉNES
            <br />
            <span style={{ color: "#762123" }}>SOMOS</span>
          </h1>
        </div>
      </section>

      {/* ── INTRO ── */}
      <section style={{ background: "#f8f4ef", padding: "100px 8vw" }}>
        <div className="max-w-screen-xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div data-aos="fade-up">
            <p className="eyebrow mb-4">Nuestra identidad</p>
            <h2 className="display-heading mb-8" style={{ fontSize: "clamp(2rem, 3.5vw, 4rem)" }}>
              MÁS QUE UN
              <br />
              <span style={{ color: "#762123" }}>COLEGIO</span>
            </h2>
            <p className="leading-relaxed mb-6" style={{ fontFamily: "var(--font-dm)", fontSize: "1rem", color: "rgba(26,26,26,0.7)", maxWidth: "480px" }}>
              En Colegio San Andrés creemos que la educación es el acto más humano y transformador que existe. Desde 1979 formamos jóvenes íntegros, curiosos y valientes, capaces de contribuir al bien común con excelencia y carácter.
            </p>
            <p className="leading-relaxed" style={{ fontFamily: "var(--font-dm)", fontSize: "1rem", color: "rgba(26,26,26,0.7)", maxWidth: "480px" }}>
              Somos una comunidad diversa unida por valores compartidos: la curiosidad intelectual, la dignidad de cada persona, el honor en cada acción y la bondad como forma de vida.
            </p>
          </div>
          <div data-aos="fade-up" data-aos-delay="150">
            <div className="grid grid-cols-2 gap-6">
              {stats.map((s) => (
                <div key={s.label} className="stat-card">
                  <p className="font-display font-bold stat-num">{s.num}</p>
                  <p className="stat-label">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── MISIÓN & VISIÓN ── */}
      <section id="mision" style={{ background: "#ffffff", padding: "100px 8vw" }}>
        <div className="max-w-screen-xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0" style={{ overflow: "hidden" }}>
            <div data-aos="fade-up" className="mission-panel" style={{ background: "#1a1a1a" }}>
              <p className="eyebrow mb-6 mission-num" style={{ color: "rgba(255,255,255,0.4)" }}>01</p>
              <h3 className="font-display font-bold uppercase text-white mb-6" style={{ fontSize: "clamp(1.8rem, 3vw, 3rem)", lineHeight: 0.9 }}>
                NUESTRA<br />MISIÓN
              </h3>
              <p style={{ fontFamily: "var(--font-dm)", fontSize: "0.95rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.8 }}>
                Formar personas íntegras, intelectualmente curiosas y comprometidas con el bien común, a través de relaciones educativas significativas, un currículo riguroso y una cultura de excelencia y carácter.
              </p>
            </div>
            <div data-aos="fade-up" data-aos-delay="100" className="mission-panel" style={{ background: "#762123" }}>
              <p className="eyebrow mb-6 mission-num" style={{ color: "rgba(255,255,255,0.4)" }}>02</p>
              <h3 className="font-display font-bold uppercase text-white mb-6" style={{ fontSize: "clamp(1.8rem, 3vw, 3rem)", lineHeight: 0.9 }}>
                NUESTRA<br />VISIÓN
              </h3>
              <p style={{ fontFamily: "var(--font-dm)", fontSize: "0.95rem", color: "rgba(255,255,255,0.7)", lineHeight: 1.8 }}>
                Ser la comunidad educativa de referencia en Chile, reconocida por transformar vidas a través de la educación, formando líderes que sirven con integridad, piensan con claridad y actúan con compasión.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── HISTORIA / TIMELINE ── */}
      <section style={{ background: "#f8f4ef", padding: "100px 8vw" }}>
        <div className="max-w-screen-xl mx-auto">
          <div data-aos="fade-up" style={{ marginBottom: "64px" }}>
            <p className="eyebrow mb-4">Nuestra trayectoria</p>
            <h2 className="display-heading" style={{ fontSize: "clamp(2rem, 3.5vw, 4rem)" }}>
              45 AÑOS DE<br /><span style={{ color: "#762123" }}>HISTORIA</span>
            </h2>
          </div>
          <div style={{ borderLeft: "2px solid rgba(118,33,35,0.2)", paddingLeft: "40px" }}>
            {timeline.map((t, i) => (
              <div key={t.year} data-aos="fade-up" data-aos-delay={String(i * 80)}
                style={{ marginBottom: "48px", position: "relative" }}>
                <div style={{
                  position: "absolute", left: "-49px", top: "4px",
                  width: "16px", height: "16px", borderRadius: "50%",
                  background: "#762123", border: "3px solid #f8f4ef"
                }} />
                <p className="font-display font-bold" style={{ fontSize: "0.7rem", color: "#762123", letterSpacing: "0.2em", marginBottom: "8px" }}>{t.year}</p>
                <h3 className="font-display font-bold uppercase" style={{ fontSize: "1.2rem", color: "#1a1a1a", marginBottom: "8px", letterSpacing: "0.05em" }}>{t.title}</h3>
                <p style={{ fontFamily: "var(--font-dm)", fontSize: "0.9rem", color: "rgba(26,26,26,0.6)", lineHeight: 1.7, maxWidth: "560px" }}>{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EQUIPO DIRECTIVO ── */}
      <section style={{ background: "#ffffff", padding: "100px 8vw" }}>
        <div className="max-w-screen-xl mx-auto">
          <div data-aos="fade-up" style={{ marginBottom: "64px" }}>
            <p className="eyebrow mb-4">Las personas detrás</p>
            <h2 className="display-heading" style={{ fontSize: "clamp(2rem, 3.5vw, 4rem)" }}>
              EQUIPO<br /><span style={{ color: "#762123" }}>DIRECTIVO</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((m, i) => (
              <div key={m.name} data-aos="fade-up" data-aos-delay={String(i * 80)}>
                <div style={{ overflow: "hidden", marginBottom: "20px", aspectRatio: "3/4" }}>
                  <img src={m.img} alt={m.name}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
                </div>
                <h3 className="font-display font-bold" style={{ fontSize: "1rem", color: "#1a1a1a", marginBottom: "4px" }}>{m.name}</h3>
                <p style={{ fontFamily: "var(--font-dm)", fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#762123" }}>{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: "#1a1a1a", padding: "100px 8vw", textAlign: "center" }}>
        <p className="eyebrow mb-6" style={{ color: "rgba(255,255,255,0.4)" }}>¿Quieres ser parte?</p>
        <h2 className="font-display font-bold uppercase text-white" style={{ fontSize: "clamp(2.5rem, 5vw, 6rem)", lineHeight: 0.9, marginBottom: "40px" }}>
          ÚNETE A<br /><span style={{ color: "#762123" }}>SAN ANDRÉS</span>
        </h2>
        <div className="flex items-center justify-center gap-4">
          <a href="/admision" className="btn-primary">Proceso de admisión →</a>
          <a href="/comunidad" className="btn-white">Conocer la comunidad</a>
        </div>
      </section>
    </PageLayout>
  );
}
