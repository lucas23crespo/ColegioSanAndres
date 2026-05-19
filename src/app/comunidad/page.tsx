"use client";

import PageLayout from "@/components/PageLayout";
import { useEffect } from "react";

const actividades = [
  { num: "01", title: "Atletismo", category: "Deporte", body: "Fútbol, básquetbol, atletismo, natación y tenis. Competimos en la Liga Escolar Metropolitana y representamos al colegio con orgullo en torneos nacionales.", img: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&q=80" },
  { num: "02", title: "Arte y Música", category: "Expresión", body: "Teatro, coro, orquesta sinfónica juvenil, taller de pintura y fotografía. Cada semestre culmina con una presentación abierta a toda la comunidad.", img: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800&q=80" },
  { num: "03", title: "Debate y Oratoria", category: "Liderazgo", body: "Club de debate estructurado, modelo de Naciones Unidas y talleres de comunicación efectiva. Participamos en competencias regionales e internacionales.", img: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80" },
  { num: "04", title: "Servicio Social", category: "Valores", body: "Programa de voluntariado anual con más de 40 horas de servicio por estudiante de media. Trabajamos con comunidades vulnerables en Santiago y regiones.", img: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&q=80" },
];

const eventos = [
  { mes: "Abril", nombre: "Semana de las Artes", desc: "Una semana dedicada a exposiciones, conciertos y obras de teatro protagonizadas por nuestros estudiantes." },
  { mes: "Junio", nombre: "Olimpiadas Lyons School", desc: "Competencia deportiva interna que une a todos los cursos en un día de celebración y espíritu de comunidad." },
  { mes: "Agosto", nombre: "Feria Científica", desc: "Proyectos de investigación presentados por estudiantes de todos los niveles, evaluados por jurados externos." },
  { mes: "Octubre", nombre: "Festival Intercultural", desc: "Celebración de la diversidad con gastronomía, música y tradiciones de las familias de nuestra comunidad." },
  { mes: "Noviembre", nombre: "Noche de Gala", desc: "Ceremonia anual de reconocimiento a la excelencia académica, artística y de liderazgo estudiantil." },
  { mes: "Diciembre", nombre: "Graduación", desc: "Ceremonia de egreso de cuarto medio, con discurso de abanderado y entrega de reconocimientos especiales." },
];

const egresados = [
  { nombre: "Sofía Herrera", generacion: "Generación 2018", logro: "Médico cirujano, UC. Hoy trabaja en programas de salud rural en La Araucanía." },
  { nombre: "Matías Contreras", generacion: "Generación 2015", logro: "Fundador de startup de tecnología educativa con operaciones en 5 países latinoamericanos." },
  { nombre: "Camila Vásquez", generacion: "Generación 2020", logro: "Ingeniera civil, beca Fulbright para magíster en MIT. Primera de su familia en estudiar en el extranjero." },
  { nombre: "Diego Peñaloza", generacion: "Generación 2012", logro: "Director de orquesta. Premio Nacional de Música Joven 2023. Lidera el programa de música de la comunidad." },
];

export default function ComunidadPage() {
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
            backgroundImage: "url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1800&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center 30%",
            filter: "brightness(0.38)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 60%)" }}
        />
        <div className="relative z-10 w-full" style={{ paddingLeft: "8vw", paddingRight: "8vw", paddingBottom: "80px" }}>
          <p className="eyebrow" style={{ color: "rgba(255,255,255,0.55)", marginBottom: "16px" }}>Vida estudiantil</p>
          <h1
            className="font-display font-bold uppercase text-white"
            style={{ fontSize: "clamp(3.5rem, 8vw, 9rem)", lineHeight: 0.88, letterSpacing: "0.05em" }}
          >
            NUESTRA
            <br />
            <span style={{ color: "#762123" }}>COMUNIDAD</span>
          </h1>
        </div>
      </section>

      {/* ── INTRO ── */}
      <section style={{ background: "#f8f4ef", padding: "100px 8vw" }}>
        <div className="max-w-screen-xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div data-aos="fade-up">
            <p className="eyebrow mb-4">Más allá del aula</p>
            <h2 className="display-heading mb-8" style={{ fontSize: "clamp(2rem, 3.5vw, 4rem)" }}>
              CRECER
              <br />
              <span style={{ color: "#762123" }}>JUNTOS</span>
            </h2>
            <p className="leading-relaxed mb-6" style={{ fontFamily: "var(--font-dm)", fontSize: "1rem", color: "rgba(26,26,26,0.7)", maxWidth: "480px" }}>
              En Lyons School la comunidad no es un complemento — es el corazón del colegio. Más de 1.200 estudiantes, 8.000 egresados, cientos de familias y docentes comprometidos forman una red de apoyo que dura toda la vida.
            </p>
            <p className="leading-relaxed" style={{ fontFamily: "var(--font-dm)", fontSize: "1rem", color: "rgba(26,26,26,0.7)", maxWidth: "480px" }}>
              La vida estudiantil está diseñada para que cada alumno encuentre su lugar — en el deporte, las artes, el liderazgo o el servicio. Porque la educación integral se vive, no solo se estudia.
            </p>
          </div>
          <div data-aos="fade-up" data-aos-delay="150" className="grid grid-cols-2 gap-4">
            {[
              "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=600&q=80",
              "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80",
              "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&q=80",
              "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80",
            ].map((src, i) => (
              <div key={i} style={{ aspectRatio: "1", overflow: "hidden" }}>
                <img src={src} alt="" className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ACTIVIDADES ── */}
      <section style={{ background: "#ffffff", padding: "100px 8vw" }}>
        <div className="max-w-screen-xl mx-auto">
          <div data-aos="fade-up" style={{ marginBottom: "64px" }}>
            <p className="eyebrow mb-4">Extraprogramático</p>
            <h2 className="display-heading" style={{ fontSize: "clamp(2rem, 3.5vw, 4rem)" }}>
              ACTIVIDADES
              <br /><span style={{ color: "#762123" }}>ESTUDIANTILES</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {actividades.map((a, i) => (
              <div
                key={a.num}
                data-aos="fade-up"
                data-aos-delay={String((i % 2) * 100)}
                className="group"
                style={{ overflow: "hidden", position: "relative" }}
              >
                <div style={{ aspectRatio: "16/9", overflow: "hidden" }}>
                  <img
                    src={a.img}
                    alt={a.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ filter: "brightness(0.75)" }}
                  />
                </div>
                <div style={{ padding: "32px 0 0 0" }}>
                  <div style={{ display: "flex", gap: "12px", alignItems: "baseline", marginBottom: "12px" }}>
                    <span style={{ fontFamily: "var(--font-dm)", fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#762123" }}>
                      {a.category}
                    </span>
                  </div>
                  <h3 className="font-display font-bold uppercase" style={{ fontSize: "1.5rem", color: "#1a1a1a", marginBottom: "12px", letterSpacing: "0.04em" }}>
                    {a.title}
                  </h3>
                  <p style={{ fontFamily: "var(--font-dm)", fontSize: "0.9rem", color: "rgba(26,26,26,0.6)", lineHeight: 1.75, maxWidth: "480px" }}>
                    {a.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EVENTOS ── */}
      <section style={{ background: "#f8f4ef", padding: "100px 8vw" }}>
        <div className="max-w-screen-xl mx-auto">
          <div data-aos="fade-up" style={{ marginBottom: "64px" }}>
            <p className="eyebrow mb-4">Calendario de vida</p>
            <h2 className="display-heading" style={{ fontSize: "clamp(2rem, 3.5vw, 4rem)" }}>
              EVENTOS
              <br /><span style={{ color: "#762123" }}>DEL AÑO</span>
            </h2>
          </div>
          <div style={{ borderLeft: "2px solid rgba(118,33,35,0.2)", paddingLeft: "40px" }}>
            {eventos.map((e, i) => (
              <div
                key={e.nombre}
                data-aos="fade-up"
                data-aos-delay={String(i * 70)}
                style={{ marginBottom: "40px", position: "relative" }}
              >
                <div style={{
                  position: "absolute", left: "-49px", top: "4px",
                  width: "16px", height: "16px", borderRadius: "50%",
                  background: "#762123", border: "3px solid #f8f4ef"
                }} />
                <p className="font-display font-bold" style={{ fontSize: "0.7rem", color: "#762123", letterSpacing: "0.2em", marginBottom: "6px" }}>{e.mes}</p>
                <h3 className="font-display font-bold uppercase" style={{ fontSize: "1.15rem", color: "#1a1a1a", marginBottom: "8px", letterSpacing: "0.05em" }}>{e.nombre}</h3>
                <p style={{ fontFamily: "var(--font-dm)", fontSize: "0.88rem", color: "rgba(26,26,26,0.6)", lineHeight: 1.7, maxWidth: "560px" }}>{e.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EGRESADOS ── */}
      <section style={{ background: "#1a1a1a", padding: "100px 8vw" }}>
        <div className="max-w-screen-xl mx-auto">
          <div data-aos="fade-up" style={{ marginBottom: "64px" }}>
            <p className="eyebrow mb-4" style={{ color: "rgba(255,255,255,0.4)" }}>Red de egresados</p>
            <h2 className="font-display font-bold uppercase text-white" style={{ fontSize: "clamp(2rem, 3.5vw, 4rem)", lineHeight: 0.9 }}>
              QUIÉNES
              <br /><span style={{ color: "#762123" }}>FORMAMOS</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {egresados.map((eg, i) => (
              <div
                key={eg.nombre}
                data-aos="fade-up"
                data-aos-delay={String((i % 2) * 100)}
                style={{
                  padding: "48px 40px",
                  borderBottom: "1px solid rgba(255,255,255,0.06)",
                  borderRight: i % 2 === 0 ? "1px solid rgba(255,255,255,0.06)" : "none",
                }}
              >
                <div style={{ width: "40px", height: "2px", background: "#762123", marginBottom: "24px" }} />
                <p style={{ fontFamily: "var(--font-dm)", fontSize: "0.88rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.75, marginBottom: "24px" }}>
                  "{eg.logro}"
                </p>
                <h4 className="font-display font-bold text-white" style={{ fontSize: "1rem", marginBottom: "4px" }}>{eg.nombre}</h4>
                <p style={{ fontFamily: "var(--font-dm)", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#762123" }}>{eg.generacion}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── APODERADOS ── */}
      <section style={{ background: "#762123", padding: "100px 8vw" }}>
        <div className="max-w-screen-xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div data-aos="fade-up">
            <p className="eyebrow mb-4" style={{ color: "rgba(255,255,255,0.5)" }}>Centro de padres</p>
            <h2 className="font-display font-bold uppercase text-white mb-8" style={{ fontSize: "clamp(2rem, 3.5vw, 4rem)", lineHeight: 0.9 }}>
              FAMILIAS
              <br />ACTIVAS
            </h2>
            <p className="leading-relaxed mb-6" style={{ fontFamily: "var(--font-dm)", fontSize: "1rem", color: "rgba(255,255,255,0.75)", maxWidth: "480px" }}>
              El Centro de Padres y Apoderados de Lyons School es un espacio activo de participación, apoyo y colaboración. Organizamos talleres, actividades y canales de comunicación directa con el equipo directivo.
            </p>
            <p className="leading-relaxed" style={{ fontFamily: "var(--font-dm)", fontSize: "1rem", color: "rgba(255,255,255,0.75)", maxWidth: "480px" }}>
              Creemos que la alianza familia-colegio es el pilar más poderoso en la formación de nuestros estudiantes.
            </p>
          </div>
          <div data-aos="fade-up" data-aos-delay="150">
            <div style={{ background: "rgba(255,255,255,0.1)", padding: "48px 40px" }}>
              {[
                { num: "8.000+", label: "Egresados activos en la red" },
                { num: "340+", label: "Familias en el Centro de Padres" },
                { num: "12", label: "Talleres para apoderados al año" },
                { num: "100%", label: "Transparencia en gestión escolar" },
              ].map((s) => (
                <div key={s.label} style={{ display: "flex", gap: "24px", alignItems: "baseline", paddingTop: "20px", paddingBottom: "20px", borderBottom: "1px solid rgba(255,255,255,0.12)" }}>
                  <span className="font-display font-bold text-white" style={{ fontSize: "2.2rem", minWidth: "100px" }}>{s.num}</span>
                  <span style={{ fontFamily: "var(--font-dm)", fontSize: "0.8rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: "#f8f4ef", padding: "100px 8vw", textAlign: "center" }}>
        <p className="eyebrow mb-6">¿Quieres ser parte?</p>
        <h2 className="font-display font-bold uppercase" style={{ fontSize: "clamp(2.5rem, 5vw, 6rem)", lineHeight: 0.9, color: "#1a1a1a", marginBottom: "40px" }}>
          ÚNETE A
          <br /><span style={{ color: "#762123" }}>LYONS SCHOOL</span>
        </h2>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <a href="/admision" className="btn-primary">Proceso de admisión →</a>
          <a href="/nosotros" className="btn-outline">Conocer el colegio</a>
        </div>
      </section>
    </PageLayout>
  );
}
