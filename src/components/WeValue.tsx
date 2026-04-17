const values = [
  {
    title: "Curiosidad",
    description: "Fomentamos el deseo de aprender, cuestionar y explorar más allá del aula.",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80",
    delay: 100,
  },
  {
    title: "Dignidad",
    description: "Cada persona merece ser tratada con respeto y valorada en su singularidad.",
    image: "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=600&q=80",
    delay: 200,
  },
  {
    title: "Honor",
    description: "La integridad y la honestidad son el fundamento de nuestra comunidad.",
    image: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=600&q=80",
    delay: 300,
  },
  {
    title: "Bondad",
    description: "Cultivamos la empatía y el servicio hacia los demás como vocación de vida.",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&q=80",
    delay: 400,
  },
];

export default function WeValue() {
  return (
    <section className="relative py-28 md:py-40 bg-[#0a0a0f] overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 glow-blue opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="text-violet-400 text-xs font-semibold tracking-[0.3em] uppercase mb-4 block">
            Nuestros valores
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-white">
            Lo que nos define
          </h2>
          <p className="mt-4 text-white/50 max-w-xl mx-auto text-base leading-relaxed">
            Cuatro valores que guían cada decisión, cada clase y cada relación dentro de nuestra comunidad.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v) => (
            <div
              key={v.title}
              className="value-card group relative rounded-2xl overflow-hidden cursor-pointer"
              data-aos="fade-up"
              data-aos-delay={v.delay}
            >
              {/* Image */}
              <div className="value-img relative h-72 md:h-80">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={v.image}
                  alt={v.title}
                  className="w-full h-full object-cover"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              </div>

              {/* Glow border on hover */}
              <div className="absolute inset-0 rounded-2xl border border-white/08 group-hover:border-violet-500/40 transition-colors duration-400" />

              {/* Text content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-display text-2xl font-bold text-white mb-2">{v.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-350">
                  {v.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
