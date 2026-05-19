"use client";

import { useEffect, useState } from "react";
import { Search, X, Menu } from "lucide-react";
import Image from "next/image";
import TextRoll from "@/components/ui/text-roll";

const navLinks = [
  { label: "Nosotros", href: "#" },
  { label: "Admisión", href: "#" },
  { label: "Comunidad", href: "#" },
  { label: "Divisiones", href: "#" },
];

const navActions = [
  { label: "Nosotros", href: "/nosotros" },
  { label: "Admisión", href: "/admision" },
  { label: "Comunidad", href: "/comunidad" },
  { label: "Portal", href: "#" },
];

const drawerLinks = [
  { label: "Nosotros", href: "/nosotros" },
  { label: "Nuestra Misión", href: "/nosotros#mision" },
  { label: "Admisión", href: "/admision" },
  { label: "Proceso de admisión", href: "/admision#proceso" },
  { label: "Vida estudiantil", href: "/comunidad" },
  { label: "Atletismo", href: "/comunidad#atletismo" },
  { label: "Arte", href: "/comunidad#arte" },
  { label: "Académico", href: "/nosotros#academico" },
  { label: "Divisiones", href: "/#divisiones" },
  { label: "Comunidad", href: "/comunidad" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "header-scrolled" : "bg-transparent"
        }`}
      >
        <div
          style={{
            maxWidth: "1536px",
            margin: "0 auto",
            height: "70px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingLeft: "64px",
            paddingRight: "64px",
          }}
        >
          {/* Logo */}
          <a href="/" style={{ display: "flex", alignItems: "center", zIndex: 10 }}>
            <Image
              src={scrolled ? "/full-logo-blue.svg" : "/full-logo.svg"}
              alt="Lyons School"
              width={140}
              height={62}
              style={{ height: "62px", width: "auto", display: "block" }}
              priority
            />
          </a>

          {/* Desktop nav actions */}
          <nav className="hidden lg:flex items-center gap-8">
            {navActions.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`nav-link text-xs font-semibold tracking-widest uppercase ${scrolled ? "text-[#1a1a1a]" : "text-white"}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right icons */}
          <div className="flex items-center gap-3 z-10">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Buscar"
              className={`hover:text-[#762123] transition-colors p-2 ${scrolled ? "text-[#1a1a1a]" : "text-white"}`}
            >
              {searchOpen ? <X size={18} /> : <Search size={18} />}
            </button>
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Menú"
              className={`flex items-center gap-2 text-xs font-semibold tracking-widest uppercase hover:text-[#762123] transition-colors ${scrolled ? "text-[#1a1a1a]" : "text-white"}`}
            >
              <Menu size={14} />
              <span className="hidden sm:block">Menú</span>
            </button>
          </div>
        </div>

        {/* Search bar */}
        <div
          className={`overflow-hidden transition-all duration-300 ${
            searchOpen ? "search-bar-open" : "search-bar-closed"
          }`}
          style={{ overflow: "hidden", maxHeight: searchOpen ? "60px" : "0", opacity: searchOpen ? 1 : 0, transition: "all 0.3s" }}
        >
          <div className="bg-white border-t border-black/10 px-6 lg:px-12 py-3 flex items-center gap-4">
            <Search size={16} className="text-[#762123] shrink-0" />
            <input
              type="text"
              placeholder="Buscar en Lyons School…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-transparent text-[#1a1a1a] placeholder-gray-400 text-sm outline-none font-display"
              autoFocus={searchOpen}
            />
            <button onClick={() => { setSearchOpen(false); setQuery(""); }} className="text-gray-400 hover:text-[#762123] transition-colors">
              <X size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen menu overlay */}
      <div
        className={`fixed inset-0 z-[200] bg-white flex flex-col transition-all duration-500 ease-out ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* X button — top right only */}
        <div className="flex justify-end px-8 py-6">
          <button
            onClick={() => setMenuOpen(false)}
            className="text-[#1a1a1a] hover:text-[#762123] transition-colors p-1"
          >
            <X size={22} />
          </button>
        </div>

        {/* Centered nav links — fills remaining height */}
        <nav className="flex-1 flex items-center justify-center">
          <ul className="flex flex-col items-center gap-4">
            {drawerLinks.map((link, i) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="group block"
                >
                  <TextRoll
                    center
                    className="font-display font-extrabold uppercase text-[#1a1a1a] group-hover:text-[#762123] transition-colors text-4xl lg:text-5xl"
                  >
                    {link.label}
                  </TextRoll>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
