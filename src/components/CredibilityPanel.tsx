"use client";

import { useEffect, useRef, useState } from "react";

const colImages = [
  [
    "https://images.unsplash.com/photo-1588072432836-e10032774350?w=400&q=80",
    "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&q=80",
    "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&q=80",
    "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&q=80",
  ],
  [
    "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=400&q=80",
    "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=400&q=80",
    "https://images.unsplash.com/photo-1560785496-3c9d27877182?w=400&q=80",
    "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=400&q=80",
  ],
  [
    "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=400&q=80",
    "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=400&q=80",
    "https://images.unsplash.com/photo-1610484826967-09c5720778c7?w=400&q=80",
    "https://images.unsplash.com/photo-1525921429624-479b6a26d84d?w=400&q=80",
  ],
];

const awards = [
  { label: "Excelencia Académica", body: "Reconocidos por el MINEDUC como colegio de alto rendimiento durante 12 años consecutivos." },
  { label: "Comunidad Excepcional", body: "Premio a la Mejor Experiencia Estudiantil por la Asociación de Colegios Privados de Chile." },
  { label: "Innovación Pedagógica", body: "Certificación internacional en metodologías activas y aprendizaje basado en proyectos." },
];

export default function CredibilityPanel() {
  const [hoveredAward, setHoveredAward] = useState<number | null>(null);
  const col0Ref = useRef<HTMLDivElement>(null);
  const col1Ref = useRef<HTMLDivElement>(null);
  const col2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const init = async () => {
      const { gsap } = await import("gsap");

      const cols = [
        { el: col0Ref.current, speed: 30 },
        { el: col1Ref.current, speed: 45 },
        { el: col2Ref.current, speed: 25 },
      ];

      cols.forEach(({ el, speed }) => {
        if (!el) return;
        const h = el.scrollHeight / 2;
        gsap.to(el, {
          y: -h,
          duration: speed,
          repeat: -1,
          ease: "none",
          modifiers: {
            y: gsap.utils.unitize((y: number) => parseFloat(String(y)) % h),
          },
        });
      });
    };
    init();
  }, []);

  return (
    <section className="h-panel relative flex" style={{ background: "#f8f4ef" }}>
      {/* Left: text */}
      <div
        className="flex flex-col justify-center z-10"
        style={{ width: "45%", background: "#f8f4ef", paddingLeft: "8vw", paddingRight: "5vw", paddingTop: "100px", paddingBottom: "80px" }}
      >
        <p className="eyebrow" style={{ marginBottom: "24px" }}>Por qué Lyons School</p>
        <h2
          className="display-heading"
          style={{ fontSize: "clamp(2.5rem, 4vw, 5rem)", marginBottom: "56px" }}
        >
          UNA EDUCACIÓN
          <br />
          <span style={{ color: "#762123" }}>QUE TRANS-</span>
          <br />
          FORMA
        </h2>

        <div className="flex flex-col" style={{ gap: "0" }}>
          {awards.map((a, i) => {
            const active = hoveredAward === i;
            return (
              <div
                key={a.label}
                className="flex"
                data-aos="fade-up"
                data-aos-delay={String(i * 100)}
                onMouseEnter={() => setHoveredAward(i)}
                onMouseLeave={() => setHoveredAward(null)}
                style={{
                  gap: "24px",
                  padding: "24px 20px",
                  borderLeft: active ? "4px solid #762123" : "4px solid transparent",
                  background: active ? "#1a1a1a" : "transparent",
                  transition: "background 0.35s ease, border-color 0.35s ease",
                  cursor: "default",
                }}
              >
                <span
                  className="font-display font-bold shrink-0"
                  style={{
                    fontSize: "0.65rem",
                    color: active ? "#fff" : "#762123",
                    letterSpacing: "0.1em",
                    marginTop: "3px",
                    transition: "color 0.35s",
                  }}
                >
                  0{i + 1}
                </span>
                <div>
                  <p
                    className="font-display font-bold uppercase tracking-wider"
                    style={{
                      fontSize: "0.82rem",
                      color: active ? "#fff" : "#1a1a1a",
                      marginBottom: "8px",
                      transition: "color 0.35s",
                    }}
                  >
                    {a.label}
                  </p>
                  <p style={{
                    fontFamily: "var(--font-dm)",
                    fontSize: "0.8rem",
                    color: active ? "rgba(255,255,255,0.65)" : "rgba(26,26,26,0.5)",
                    lineHeight: 1.7,
                    transition: "color 0.35s",
                  }}>
                    {a.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: "52px" }}>
          <a href="#" className="btn-primary">
            Nuestra historia →
          </a>
        </div>
      </div>

      {/* Right: auto-scroll image columns */}
      <div
        className="flex-1 flex gap-3 overflow-hidden px-4"
        style={{ height: "100%", paddingTop: "70px" }}
      >
        {colImages.map((imgs, ci) => {
          const colRef = [col0Ref, col1Ref, col2Ref][ci];
          const doubled = [...imgs, ...imgs];
          return (
            <div key={ci} className="exp-col flex-1 relative" style={{ height: "100%" }}>
              <div ref={colRef} className="exp-col-inner" style={{ marginTop: ci % 2 === 1 ? "-60px" : "0" }}>
                {doubled.map((src, j) => (
                  <div
                    key={j}
                    className="overflow-hidden"
                    style={{ height: ci === 1 ? "220px" : "200px", flexShrink: 0 }}
                  >
                    <img
                      src={src}
                      alt=""
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                        transition: "transform 0.8s cubic-bezier(0.25,0.46,0.45,0.94)",
                        transform: "scale(1)",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLImageElement).style.transform = "scale(1.08)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLImageElement).style.transform = "scale(1)";
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
