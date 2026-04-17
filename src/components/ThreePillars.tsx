const pillars = [
  {
    title: "Atletismo",
    subtitle: "Cuerpo y carácter",
    description:
      "Más de 25 disciplinas deportivas para todos los niveles. Nuestros equipos compiten en ligas regionales y nacionales, formando atletas y líderes.",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&q=80",
    cta: "Descubrir Atletismo",
    href: "#atletismo",
    delay: 100,
    accent: "from-blue-600/60",
  },
  {
    title: "Arte",
    subtitle: "Expresión y creatividad",
    description:
      "Teatro, música, danza y artes visuales. Un programa robusto que forma artistas y ciudadanos creativos con sensibilidad estética.",
    image: "https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=800&q=80",
    cta: "Descubrir Arte",
    href: "#arte",
    delay: 200,
    accent: "from-violet-600/60",
  },
  {
    title: "Académico",
    subtitle: "Mente y excelencia",
    description:
      "Currículo de alto estándar con programa IB, énfasis en ciencias y humanidades, y un cuerpo docente altamente calificado.",
    image: "https://images.unsplash.com/photo-1513258496099-48168024aec0?w=800&q=80",
    cta: "Descubrir Académico",
    href: "#academico",
    delay: 300,
    accent: "from-emerald-600/60",
  },
];

export default function ThreePillars() {
  return (
    <section className="relative py-28 md:py-40 bg-[#0a0a0f] overflow-hidden" id="pilares">
      {/* Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-violet-600/08 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="text-violet-400 text-xs font-semibold tracking-[0.3em] uppercase mb-3 block">
            Los tres pilares
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-white">
            Una educación completa
          </h2>
          <p className="mt-4 text-white/50 max-w-lg mx-auto text-base">
            Atletismo, Arte y Academia: tres pilares que se entrelazan para formar
            personas íntegras y apasionadas.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="pillar-card group relative rounded-2xl overflow-hidden flex flex-col"
              data-aos="fade-up"
              data-aos-delay={p.delay}
            >
              {/* Image */}
              <div className="pillar-img-wrap relative h-64 md:h-72">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover"
                />
                {/* Gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t ${p.accent} to-transparent opacity-60`} />
              </div>

              {/* Content */}
              <div className="flex-1 bg-[#0e0e1a] border border-white/08 rounded-b-2xl p-7 flex flex-col gap-4 group-hover:border-white/15 transition-colors duration-400">
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-wider font-medium mb-1">{p.subtitle}</p>
                  <h3 className="font-display text-2xl font-bold text-white">{p.title}</h3>
                </div>
                <p className="text-white/60 text-sm leading-relaxed flex-1">{p.description}</p>
                <a
                  href={p.href}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-white group-hover:gap-3 transition-all duration-300 mt-2"
                >
                  {p.cta}
                  <span className="text-violet-400">→</span>
                </a>
              </div>

              {/* Hover glow border */}
              <div className="absolute inset-0 rounded-2xl pointer-events-none border border-transparent group-hover:border-violet-500/20 transition-colors duration-400" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
