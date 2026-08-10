import { Link } from "react-router-dom";
import { MapPin, ExternalLink, Star } from "lucide-react";
import { businessConfig } from "../data/businessConfig";

export default function Footer() {
  const year = new Date().getFullYear();

  const navLinks = [
    { to: "/", label: "Accueil" },
    { to: "/prestations", label: "Prestations" },
    { to: "/galerie", label: "Galerie" },
    { to: "/rendez-vous", label: "Rendez-vous" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <footer
      className="border-t"
      style={{ background: "var(--surface)", borderColor: "var(--border-gold)" }}
      role="contentinfo"
    >
      <div className="max-w-screen-2xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 mb-14">
          {/* Brand */}
          <div className="lg:col-span-2">
            <p
              className="font-editorial text-[var(--sand)] mb-1"
              style={{ fontSize: "clamp(1.4rem,2.5vw,1.8rem)", fontWeight: 600 }}
            >
              <span className="grad-gold">733</span> Barber Shop
            </p>
            <p className="font-label text-[0.6rem] tracking-[0.3em] uppercase text-[var(--gold)] mb-5">
              Six-Fours-les-Plages · Var
            </p>
            <p className="font-body text-sm text-[var(--sand-soft)] max-w-xs leading-relaxed mb-5">
              Barbier et coiffeur homme à Six-Fours-les-Plages. Dégradés propres, contours précis, barbe sur-mesure.
            </p>

            {/* Rating badge */}
            <div
              className="inline-flex items-center gap-2 px-3 py-2 rounded-xl"
              style={{ background: "var(--card-bg)", border: "1px solid var(--border-gold)" }}
            >
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={11}
                    style={{
                      color: i < Math.round(businessConfig.rating.score) ? "var(--gold)" : "var(--sand-faint)",
                      fill: "currentColor",
                    }}
                  />
                ))}
              </div>
              <span className="font-body text-xs font-semibold text-[var(--sand)]">
                {businessConfig.rating.score.toFixed(1)}
              </span>
              <span className="font-body text-xs text-[var(--sand-faint)]">
                ({businessConfig.rating.count} avis Google)
              </span>
            </div>

            {/* Socials */}
            <div className="flex gap-4 mt-5">
              {businessConfig.socialMedia.instagram.verified && (
                <a
                  href={businessConfig.socialMedia.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label tracking-widest text-[9px] uppercase text-[var(--sand-faint)] hover:text-[var(--gold)] transition-colors"
                >
                  Instagram
                </a>
              )}
              {businessConfig.socialMedia.tiktok.verified && (
                <a
                  href={businessConfig.socialMedia.tiktok.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label tracking-widest text-[9px] uppercase text-[var(--sand-faint)] hover:text-[var(--gold)] transition-colors"
                >
                  TikTok
                </a>
              )}
              {businessConfig.socialMedia.facebook.verified && (
                <a
                  href={businessConfig.socialMedia.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label tracking-widest text-[9px] uppercase text-[var(--sand-faint)] hover:text-[var(--gold)] transition-colors"
                >
                  Facebook
                </a>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-label tracking-[0.22em] text-[9px] uppercase text-[var(--gold)] mb-4">
              Navigation
            </p>
            <nav aria-label="Navigation du pied de page">
              <ul className="space-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="font-body text-sm text-[var(--sand-soft)] hover:text-[var(--sand)] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Location */}
          <div>
            <p className="font-label tracking-[0.22em] text-[9px] uppercase text-[var(--gold)] mb-4">
              Localisation
            </p>
            <address className="not-italic mb-4">
              <div className="flex items-start gap-2">
                <MapPin size={13} className="mt-0.5 shrink-0" style={{ color: "var(--gold)" }} />
                <div>
                  <p className="font-body text-sm text-[var(--sand-soft)]">733 Barber Shop</p>
                  {businessConfig.address.street && (
                    <p className="font-body text-sm text-[var(--sand-soft)]">{businessConfig.address.street}</p>
                  )}
                  <p className="font-body text-sm text-[var(--sand-soft)]">
                    {businessConfig.address.postalCode} {businessConfig.address.city}
                  </p>
                  <p className="font-body text-sm text-[var(--sand-soft)]">{businessConfig.address.department}</p>
                </div>
              </div>
            </address>

            <a
              href={businessConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-label tracking-widest text-[9px] uppercase hover:text-[var(--gold)] transition-colors"
              style={{ color: "var(--gold-deep)" }}
            >
              <ExternalLink size={11} />
              Obtenir l'itinéraire
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="gold-line mb-6" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-label text-[9px] tracking-wider text-[var(--sand-faint)] uppercase">
            © {year} 733 Barber Shop · Six-Fours-les-Plages, Var
          </p>
          <p className="font-label text-[9px] tracking-wider text-[var(--sand-faint)] uppercase">
            Site réalisé par{" "}
            <a
              href="https://github.com/zaddywebbuilds"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--gold)] transition-colors"
            >
              Zaddy Web Builds
            </a>
          </p>
        </div>
      </div>
      <div className="h-20 lg:hidden" style={{ background: "var(--surface)" }} aria-hidden="true" />
    </footer>
  );
}
