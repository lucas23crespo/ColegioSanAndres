"use client";

import { useState, useRef, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";

const divisions = [
  {
    title: "Kínder",
    range: "Pre-Kínder y Kínder",
    age: "4 – 6 años",
    description: "Donde el juego es aprendizaje. Formamos la base de todo: el amor por aprender, la confianza en uno mismo y la capacidad de relacionarse con otros.",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=900&q=80",
    link: "#",
  },
  {
    title: "Básica",
    range: "1° a 6° Básico",
    age: "6 – 12 años",
    description: "Construimos hábitos de estudio, amor por la lectura y las matemáticas, y un sentido de comunidad que dura toda la vida. Cada alumno es conocido.",
    image: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=900&q=80",
    link: "#",
  },
  {
    title: "Media Inferior",
    range: "7° Básico a 2° Medio",
    age: "12 – 15 años",
    description: "Mentores que acompañan cada proceso, fomentando el pensamiento crítico, el debate y la exploración de talentos en la adolescencia temprana.",
    image: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=900&q=80",
    link: "#",
  },
  {
    title: "Media Superior",
    range: "3° a 4° Medio",
    age: "15 – 18 años",
    description: "Preparamos a nuestros egresados para las mejores universidades de Chile y el mundo, con orientación vocacional y cursos avanzados.",
    image: "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=900&q=80",
    link: "#",
  },
];

export default function DivisionsPanel() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [smoothPosition, setSmoothPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const lerp = (start: number, end: number, factor: number) =>
      start + (end - start) * factor;

    const animate = () => {
      setSmoothPosition((prev) => ({
        x: lerp(prev.x, mousePosition.x, 0.12),
        y: lerp(prev.y, mousePosition.y, 0.12),
      }));
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [mousePosition]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    }
  };

  return (
    <section
      className="h-panel relative flex flex-col items-center justify-center"
      style={{ background: "#f8f4ef" }}
      ref={containerRef}
      onMouseMove={handleMouseMove}
    >
      {/* Floating image that follows cursor — absolute so it works inside GSAP transform */}
      <div
        className="pointer-events-none absolute z-50 overflow-hidden"
        style={{
          left: 0,
          top: 0,
          transform: `translate3d(${smoothPosition.x + 32}px, ${smoothPosition.y - 130}px, 0)`,
          opacity: isVisible ? 1 : 0,
          scale: isVisible ? "1" : "0.85",
          transition: "opacity 0.3s cubic-bezier(0.4,0,0.2,1), scale 0.3s cubic-bezier(0.4,0,0.2,1)",
          width: "340px",
          height: "220px",
          borderRadius: "20px",
          boxShadow: "0 24px 60px rgba(0,0,0,0.2)",
        }}
      >
        {divisions.map((d, i) => (
          <img
            key={d.title}
            src={d.image}
            alt={d.title}
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              opacity: hoveredIndex === i ? 1 : 0,
              transform: hoveredIndex === i ? "scale(1)" : "scale(1.08)",
              filter: hoveredIndex === i ? "none" : "blur(8px)",
              transition: "all 0.5s ease-out",
            }}
          />
        ))}
      </div>

      {/* Main content — vertically centered in panel */}
      <div className="w-full" style={{ paddingLeft: "8vw", paddingRight: "8vw" }}>
        {/* Header */}
        <div className="flex items-end justify-between" style={{ marginBottom: "48px" }}>
          <div>
            <p className="eyebrow mb-3">Nuestras comunidades</p>
            <h2
              className="display-heading"
              style={{ fontSize: "clamp(1.8rem, 2.8vw, 3rem)" }}
            >
              NUESTRAS{" "}
              <span style={{ color: "#762123" }}>DIVISIONES</span>
            </h2>
          </div>
          <p
            className="text-xs text-[#1a1a1a]/45 max-w-xs text-right leading-relaxed hidden lg:block"
            style={{ fontFamily: "var(--font-dm)" }}
          >
            Cuatro comunidades distintas, un mismo propósito: formar personas íntegras y capaces.
          </p>
        </div>

        {/* Division rows */}
        <div>
          {divisions.map((d, i) => (
            <a
              key={d.title}
              href={d.link}
              className="group block"
              onMouseEnter={() => { setHoveredIndex(i); setIsVisible(true); }}
              onMouseLeave={() => { setHoveredIndex(null); setIsVisible(false); }}
            >
              <div
                className="border-t transition-all duration-300"
                style={{
                  borderColor: hoveredIndex === i ? "#762123" : "rgba(0,0,0,0.1)",
                  display: "grid",
                  gridTemplateColumns: "32px 38% 1fr 140px",
                  alignItems: "center",
                  gap: "24px",
                  paddingTop: "28px",
                  paddingBottom: "28px",
                  minHeight: "90px",
                }}
              >
                {/* Col 1: number */}
                <span
                  className="font-display font-bold"
                  style={{ fontSize: "0.65rem", color: "#762123", letterSpacing: "0.12em" }}
                >
                  0{i + 1}
                </span>

                {/* Col 2: title + range — fixed width */}
                <div>
                  <h3
                    className="font-display font-bold uppercase transition-colors duration-300"
                    style={{
                      fontSize: "clamp(1.5rem, 2.5vw, 2.8rem)",
                      letterSpacing: "0.04em",
                      lineHeight: 1,
                      color: hoveredIndex === i ? "#762123" : "#1a1a1a",
                    }}
                  >
                    {d.title}
                  </h3>
                  <p
                    className="mt-1"
                    style={{
                      fontFamily: "var(--font-dm)",
                      fontSize: "0.78rem",
                      color: "rgba(26,26,26,0.5)",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {d.range}
                  </p>
                </div>

                {/* Col 3: description — always at same X */}
                <p
                  className="text-sm leading-relaxed transition-all duration-300"
                  style={{
                    fontFamily: "var(--font-dm)",
                    color: hoveredIndex === i ? "rgba(26,26,26,0.7)" : "rgba(26,26,26,0.35)",
                    transform: hoveredIndex === i ? "translateX(0)" : "translateX(6px)",
                  }}
                >
                  {d.description}
                </p>

                {/* Col 4: age + arrow */}
                <div className="flex items-center justify-end gap-4">
                  <span
                    style={{
                      fontFamily: "var(--font-dm)",
                      fontSize: "0.72rem",
                      letterSpacing: "0.1em",
                      color: "rgba(26,26,26,0.4)",
                      textTransform: "uppercase",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {d.age}
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="transition-all duration-300 shrink-0"
                    style={{
                      color: "#762123",
                      opacity: hoveredIndex === i ? 1 : 0,
                      transform: hoveredIndex === i ? "translate(0,0)" : "translate(-4px,4px)",
                    }}
                  />
                </div>
              </div>
            </a>
          ))}
          {/* Bottom border */}
          <div style={{ borderTop: "1px solid rgba(0,0,0,0.08)", marginTop: "auto" }} />
        </div>
      </div>
    </section>
  );
}
