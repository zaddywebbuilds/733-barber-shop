import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MapPin } from "lucide-react";
import { businessConfig } from "../data/businessConfig";

const navLinks = [
  { to: "/", label: "Accueil" },
  { to: "/prestations", label: "Prestations" },
  { to: "/galerie", label: "Galerie" },
  { to: "/rendez-vous", label: "Rendez-vous" },
  { to: "/contact", label: "Contact" },
];

const quickLinks = [
  { to: "/prestations", label: "Prestations" },
  { to: "/galerie", label: "Galerie" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <nav
        className="absolute top-0 left-0 right-0 z-50 px-5 md:px-10 pt-6 transition-all duration-300"
        style={scrolled ? {
          position: "fixed",
          background: "rgba(255,255,255,0.92)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(233,30,140,0.12)",
          paddingTop: "1rem",
          paddingBottom: "1rem",
          boxShadow: "0 2px 20px rgba(233,30,140,0.08)",
        } : {}}
      >
        <div className="max-w-screen-2xl mx-auto grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          {/* Left */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMenuOpen(true)}
              className="chip"
              aria-label="Ouvrir le menu"
            >
              <Menu size={14} />
              <span className="hidden sm:inline font-label tracking-wider text-xs">Menu</span>
            </button>
            {quickLinks.map((l) => (
              <Link key={l.to} to={l.to} className="chip hidden lg:inline-flex font-label tracking-wider text-xs">
                {l.label}
              </Link>
            ))}
          </div>

          {/* Center — wordmark */}
          <Link to="/" className="text-center" aria-label="733 Barber Shop — Accueil">
            <span
              className="block font-editorial text-[var(--sand)] leading-none"
              style={{ fontSize: "clamp(1rem,1.6vw,1.25rem)", letterSpacing: "0.04em", fontWeight: 600 }}
            >
              <span className="grad-gold">733</span> Barber Shop
            </span>
            <span className="block font-label text-[0.55rem] tracking-[0.34em] uppercase text-[var(--gold)] mt-0.5 opacity-80">
              Six-Fours · Var
            </span>
          </Link>

          {/* Right */}
          <div className="flex items-center gap-2 justify-end">
            <Link to="/rendez-vous" className="chip font-label tracking-wider text-xs">
              <span className="hidden sm:inline">Rendez-vous</span>
              <span className="sm:hidden">RDV</span>
            </Link>
            <a
              href={businessConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="chip"
              aria-label="Itinéraire"
            >
              <MapPin size={14} />
            </a>
          </div>
        </div>
      </nav>

      {/* Full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[120] flex flex-col"
            style={{
              background: "linear-gradient(170deg,#FFF0F5 0%,#FFFFFF 60%,#FFF5F8 100%)",
              borderRight: "none",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
          >
            {/* Decorative glow */}
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{ background: "linear-gradient(90deg,transparent,var(--gold),transparent)" }}
            />

            <div className="flex items-center justify-between px-5 md:px-10 pt-6">
              <span
                className="font-editorial text-[var(--sand)]"
                style={{ fontSize: "clamp(1rem,1.6vw,1.25rem)", letterSpacing: "0.04em" }}
              >
                <span className="grad-gold">733</span> Barber Shop
              </span>
              <button onClick={() => setMenuOpen(false)} className="chip" aria-label="Fermer le menu">
                <X size={16} />
              </button>
            </div>

            <div className="flex-1 grid place-items-center px-6">
              <ul className="w-full max-w-lg">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.to}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 * i, duration: 0.4 }}
                    className="border-b border-[rgba(233,30,140,0.10)]"
                  >
                    <NavLink
                      to={link.to}
                      onClick={() => setMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex items-baseline gap-4 py-4 font-editorial text-[clamp(2rem,6vw,3.2rem)] transition-colors ${
                          isActive
                            ? "text-[var(--gold)]"
                            : "text-[var(--sand)] hover:text-[var(--gold-light)]"
                        }`
                      }
                    >
                      <span className="font-label text-[0.58rem] tracking-[0.25em] text-[var(--sand-faint)]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {link.label}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="px-5 md:px-10 pb-10 flex flex-wrap justify-center gap-3">
              <Link to="/rendez-vous" onClick={() => setMenuOpen(false)} className="btn btn-gold">
                Prendre rendez-vous
              </Link>
              <a
                href={businessConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <MapPin size={14} /> Itinéraire
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
