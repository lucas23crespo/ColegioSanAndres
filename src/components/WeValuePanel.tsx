"use client";

import { useState } from "react";

const values = [
  {
    num: "01",
    title: "Curiosidad",
    body: "Embrace lifelong learning.",
    img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=700&q=80",
  },
  {
    num: "02",
    title: "Dignidad",
    body: "Respect the infinite worth of everyone.",
    img: "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=700&q=80",
  },
  {
    num: "03",
    title: "Honor",
    body: "Do what is right.",
    img: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=700&q=80",
  },
  {
    num: "04",
    title: "Bondad",
    body: "Care for others.",
    img: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=700&q=80",
  },
];

export default function WeValuePanel() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      className="h-panel flex flex-col"
      style={{ background: "#ffffff" }}
    >
      {/* Full height wrapper, vertically centered */}
      <div
        className="flex flex-col h-full"
        style={{ paddingLeft: "8vw", paddingRight: "8vw", paddingTop: "100px", paddingBottom: "48px" }}
      >
        {/* Header — stays at top */}
        <div className="flex items-end justify-between mb-0">
          <div>
            <p className="eyebrow mb-2">Nuestra filosofía</p>
            <h2
              className="display-heading"
              style={{ fontSize: "clamp(1.6rem, 2.4vw, 2.8rem)" }}
            >
              LO QUE{" "}
              <span style={{ color: "#762123" }}>VALORAMOS</span>
            </h2>
          </div>
          <p
            className="text-xs text-[#1a1a1a]/45 max-w-xs text-right leading-relaxed hidden lg:block"
            style={{ fontFamily: "var(--font-dm)" }}
          >
            Cuatro principios que guían cada decisión, cada clase y cada relación en nuestra comunidad.
          </p>
        </div>

        {/* Cards — fill remaining space and center vertically */}
        <div className="flex-1 flex flex-col justify-center">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px",
          }}
        >
          {values.map((v, i) => (
            <div
              key={v.num}
              data-aos="fade-up"
              data-aos-delay={String(i * 80)}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Image — grows taller + zooms on hover */}
              <div
                style={{
                  position: "relative",
                  overflow: "hidden",
                  height: hovered === i ? "58vh" : "40vh",
                  transition: "height 0.5s cubic-bezier(0.25,0.46,0.45,0.94)",
                }}
              >
                <img
                  src={v.img}
                  alt={v.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transform: hovered === i ? "scale(1.08)" : "scale(1)",
                    transition: "transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94)",
                  }}
                />
                {/* Number overlaid on image — top left */}
                <span
                  className="absolute top-4 left-4 font-display font-bold text-white"
                  style={{
                    fontSize: "1.4rem",
                    lineHeight: 1,
                    textShadow: "0 2px 12px rgba(0,0,0,0.5)",
                    zIndex: 2,
                  }}
                >
                  {v.num}
                </span>
              </div>

              {/* Below image */}
              <div className="home-card-text">
                <h3
                  className="font-display font-bold uppercase"
                  style={{
                    fontSize: "0.9rem",
                    letterSpacing: "0.12em",
                    color: "#762123",
                    marginBottom: "5px",
                  }}
                >
                  {v.title}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-dm)",
                    fontSize: "0.78rem",
                    color: "rgba(26,26,26,0.55)",
                    marginBottom: "12px",
                    lineHeight: 1.5,
                  }}
                >
                  {v.body}
                </p>
                <a
                  href="#"
                  style={{
                    fontFamily: "var(--font-dm)",
                    fontSize: "0.6rem",
                    fontWeight: 700,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "#1a1a1a",
                    borderBottom: "1.5px solid #1a1a1a",
                    paddingBottom: "2px",
                    display: "inline-block",
                    textDecoration: "none",
                    transition: "color 0.2s, border-color 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.color = "#762123";
                    el.style.borderColor = "#762123";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.color = "#1a1a1a";
                    el.style.borderColor = "#1a1a1a";
                  }}
                >
                  Saber más →
                </a>
              </div>
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
