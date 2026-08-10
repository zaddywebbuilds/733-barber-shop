import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { businessConfig } from "../data/businessConfig";
import { ringPhotos } from "../data/images";

const services = [
  { label: "Dégradé",  emoji: "✂️",  angle: -90  },
  { label: "Taper",    emoji: "⚡",  angle: -45  },
  { label: "Contours", emoji: "📐",  angle:   0  },
  { label: "Barbe",    emoji: "🪒",  angle:  45  },
  { label: "Coupe",    emoji: "💈",  angle:  90  },
  { label: "Texturé",  emoji: "✨",  angle: 135  },
  { label: "Nuque",    emoji: "🎯",  angle: 180  },
  { label: "Finition", emoji: "💎",  angle: -135 },
];

const PETAL_W  = "32%";
const TRANSLATE = "-118%";

export default function Hero() {
  return (
    <section aria-label="Accueil — 733 Barber Shop Six-Fours-les-Plages">
      <div className="hero-shell hero-stage">
        {/* Pink-to-cyan light pillars */}
        <div className="hero-pillars" aria-hidden="true">
          {[18, 32, 50, 68, 82].map((l) => (
            <span key={l} style={{ left: `${l}%` }} />
          ))}
        </div>

        {/* Aurora orbs — floating behind the ring */}
        <div
          className="aurora-orb aurora-orb-pink"
          style={{ width: "46%", aspectRatio: "1", top: "2%", left: "-8%" }}
          aria-hidden="true"
        />
        <div
          className="aurora-orb aurora-orb-blue"
          style={{ width: "50%", aspectRatio: "1", bottom: "-4%", right: "-10%" }}
          aria-hidden="true"
        />
        <div
          className="aurora-orb aurora-orb-purple"
          style={{ width: "34%", aspectRatio: "1", top: "38%", left: "38%" }}
          aria-hidden="true"
        />

        {/* Radial petal ring */}
        <motion.div
          className="fan relative z-10 flex-shrink-0"
          style={{
            width:  "min(88vw, 88svh, 560px)",
            height: "min(88vw, 88svh, 560px)",
          }}
          initial={{ opacity: 0, scale: 0.82 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        >
          {/* Pink aura glow behind ring */}
          <div
            className="aura"
            style={{ width: "68%", aspectRatio: "1", top: "16%", left: "16%" }}
            aria-hidden="true"
          />

          <div className="ring-orbit">
            {services.map((s, i) => (
              <div
                key={s.label}
                className="fan-petal"
                style={{
                  width: PETAL_W,
                  aspectRatio: "1",
                  transform: `translate(-50%, -50%) rotate(${s.angle}deg) translate(0, ${TRANSLATE})`,
                }}
              >
                <img
                  src={ringPhotos[i]}
                  alt=""
                  aria-hidden="true"
                  loading={i < 2 ? "eager" : "lazy"}
                  decoding={i === 0 ? "sync" : "async"}
                  fetchPriority={i < 2 ? "high" : "auto"}
                />
                <div className="ring-label absolute inset-0 flex flex-col items-center justify-center gap-[2px]">
                  <span
                    className="leading-none select-none"
                    style={{ fontSize: "clamp(0.85rem, 2.8vw, 1.3rem)" }}
                    aria-hidden="true"
                  >
                    {s.emoji}
                  </span>
                  <span
                    className="font-label uppercase text-center leading-none"
                    style={{
                      fontSize: "clamp(6px, 1.5vw, 10px)",
                      letterSpacing: "0.1em",
                      color: "var(--gold-light)",
                      textShadow: "0 1px 8px rgba(0,0,0,.95)",
                    }}
                  >
                    {s.label}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Core badge */}
          <div className="fan-core" style={{ width: "34%", aspectRatio: "1", zIndex: 6 }}>
            <div>
              <p
                className="font-editorial leading-none mb-0.5"
                style={{ fontSize: "clamp(1rem, 2.8vw, 1.5rem)", color: "var(--gold)" }}
              >
                ✂
              </p>
              <p
                className="font-editorial leading-none tracking-wide grad-gold"
                style={{ fontSize: "clamp(1.1rem, 3vw, 1.7rem)" }}
              >
                733
              </p>
              <p
                className="font-label uppercase mt-1"
                style={{ fontSize: "clamp(5.5px, 1.3vw, 8.5px)", letterSpacing: "0.24em", color: "var(--gold-deep)" }}
              >
                BARBER SHOP
              </p>
            </div>
          </div>
        </motion.div>

        {/* Title + CTAs */}
        <motion.div
          className="relative z-10 text-center w-full px-5 md:px-10 mt-4 pb-8"
          style={{ maxWidth: "min(100%, 700px)" }}
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.55 }}
        >
          <h1 className="font-editorial leading-[1.02] text-[var(--sand)]">
            <span className="block" style={{ fontSize: "clamp(1.6rem, 4vw, 3rem)" }}>
              Votre style mérite
            </span>
            <span
              className="block grad-gold"
              style={{ fontSize: "clamp(1.6rem, 4vw, 3rem)" }}
            >
              un artisan qui s'y connaît.
            </span>
          </h1>

          <p
            className="mt-3 mx-auto"
            style={{
              fontSize: "clamp(0.82rem, 1.1vw, 0.96rem)",
              maxWidth: "44ch",
              color: "var(--sand-soft)",
            }}
          >
            Barbier à Six-Fours-les-Plages (Var). Coupes nettes, dégradés précis et barbe sur-mesure.
            Note{" "}
            <strong style={{ color: "var(--gold)" }}>
              {businessConfig.rating.score}/5
            </strong>{" "}
            sur Google ({businessConfig.rating.count} avis).
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link to="/rendez-vous" className="btn btn-gold">
              Prendre rendez-vous
            </Link>
            <Link to="/prestations" className="btn btn-ghost">
              Nos prestations
            </Link>
            <a
              href={businessConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <MapPin size={14} />
              Itinéraire
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
