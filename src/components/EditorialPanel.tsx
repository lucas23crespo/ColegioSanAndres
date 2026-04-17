"use client";

import { CircularTestimonials } from "@/components/ui/circular-testimonials";

const slides = [
  {
    name: "Nuestra Misión",
    designation: "Formamos líderes con propósito",
    quote:
      "En Colegio San Andrés creemos que la verdadera educación va más allá del aula. Formamos jóvenes íntegros, capaces de pensar con claridad, actuar con honor y servir con compasión en un mundo que los necesita.",
    src: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80",
  },
  {
    name: "Código de Honor",
    designation: "La integridad es la base de todo",
    quote:
      "Nuestro código de honor no es un reglamento — es un pacto entre estudiantes, profesores y familias. Nos comprometemos a ser veraces, justos y valientes, incluso cuando nadie nos observa.",
    src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80",
  },
  {
    name: "Pasiones & Talentos",
    designation: "Cada alumno es un mundo",
    quote:
      "Desde teatro y orquesta hasta robótica y debate internacional — en San Andrés existe un espacio para cada pasión. Contamos con más de 40 actividades extraprogramáticas que amplían los horizontes de nuestros estudiantes.",
    src: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800&q=80",
  },
];

export default function EditorialPanel() {
  return (
    <section
      className="h-panel flex items-center justify-center"
      style={{ background: "#ffffff" }}
    >
      <div
        className="w-full flex items-center justify-center"
        style={{ paddingLeft: "6vw", paddingRight: "6vw", paddingTop: "80px" }}
      >
        <CircularTestimonials
          testimonials={slides}
          autoplay={true}
          colors={{
            name: "#762123",
            designation: "#1a1a1a",
            testimony: "rgba(26,26,26,0.65)",
            arrowBackground: "#1a1a1a",
            arrowForeground: "#ffffff",
            arrowHoverBackground: "#762123",
          }}
          fontSizes={{
            name: "1.6rem",
            designation: "0.85rem",
            quote: "0.95rem",
          }}
        />
      </div>
    </section>
  );
}
