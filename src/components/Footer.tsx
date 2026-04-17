import { Phone, MapPin, Mail, Globe, Share2, AtSign, Play } from "lucide-react";

const quickLinks = [
  { label: "Nuestra Misión", href: "#mision" },
  { label: "Vida Estudiantil", href: "#vida" },
  { label: "Atletismo", href: "#atletismo" },
  { label: "Arte", href: "#arte" },
  { label: "Académico", href: "#academico" },
  { label: "Divisiones", href: "#divisiones" },
  { label: "Admisiones", href: "#admisiones" },
];

const socials = [
  { Icon: AtSign, label: "Instagram", href: "#" },
  { Icon: Globe, label: "Facebook", href: "#" },
  { Icon: Share2, label: "LinkedIn", href: "#" },
  { Icon: Play, label: "YouTube", href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#050508] border-t border-white/08 overflow-hidden">
      {/* Top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[200px] bg-violet-600/08 blur-[100px] rounded-full pointer-events-none" />

      {/* Admissions CTA Banner */}
      <div className="border-b border-white/08">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="font-display text-3xl md:text-4xl font-bold text-white mb-2">
              Sé parte de San Andrés
            </h3>
            <p className="text-white/50 text-sm max-w-sm">
              Inicia el proceso de admisión hoy y descubre por qué somos el colegio
              preferido de las familias en Santiago.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
            <a
              href="#admisiones"
              className="bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700 text-white text-sm font-semibold px-8 py-3.5 rounded-full transition-all duration-300 hover:shadow-[0_0_25px_rgba(108,59,255,0.4)]"
            >
              Consultar admisión
            </a>
            <a
              href="#postular"
              className="border border-white/25 hover:border-violet-500/60 hover:bg-violet-600/10 text-white text-sm font-semibold px-8 py-3.5 rounded-full transition-all duration-300"
            >
              Postular ahora
            </a>
          </div>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-600 to-blue-500 flex items-center justify-center text-white font-bold text-sm font-display">
                SA
              </div>
              <span className="text-white font-display font-semibold">Colegio San Andrés</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed">
              Formando líderes íntegros para Chile y el mundo desde 1983.
            </p>
            {/* Socials */}
            <div className="flex gap-3 mt-6">
              {socials.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-white/15 hover:border-violet-500/50 hover:bg-violet-600/15 flex items-center justify-center text-white/50 hover:text-white transition-all duration-300 hover:scale-110"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-5">
              Navegación
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-white/45 hover:text-white text-sm transition-colors duration-200 hover:pl-1 inline-block relative group"
                  >
                    {l.label}
                    <span className="absolute -bottom-px left-0 w-0 h-px bg-violet-400 group-hover:w-full transition-all duration-300" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-5">
              Contacto
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={15} className="text-violet-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-white/70 text-sm">+56 2 2345 6789</p>
                  <p className="text-white/40 text-xs mt-0.5">Lun–Vie, 8:00–18:00</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={15} className="text-violet-400 shrink-0 mt-0.5" />
                <p className="text-white/70 text-sm">admisiones@colegiosanandres.cl</p>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-violet-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-white/70 text-sm">Av. Las Condes 12.345</p>
                  <p className="text-white/40 text-xs">Vitacura, Santiago, Chile</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Admissions quick */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-5">
              Admisiones
            </h4>
            <p className="text-white/45 text-sm leading-relaxed mb-5">
              Proceso de admisión 2026 abierto. Cupos limitados para Kínder, Básica y Media.
            </p>
            <a
              href="#admisiones"
              className="block text-center border border-violet-500/40 hover:bg-violet-600/20 text-violet-300 hover:text-white text-sm font-semibold py-3 rounded-full transition-all duration-300"
            >
              Ver proceso
            </a>
            <a
              href="#visita"
              className="block text-center mt-3 text-white/40 hover:text-white text-sm transition-colors duration-200"
            >
              Agendar visita →
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/06">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/25 text-xs">
            © {new Date().getFullYear()} Colegio San Andrés. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            {["Política de privacidad", "Términos de uso", "Mapa del sitio"].map((l) => (
              <a key={l} href="#" className="text-white/25 hover:text-white/60 text-xs transition-colors duration-200">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
