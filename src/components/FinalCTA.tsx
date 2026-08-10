import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { businessConfig } from "../data/businessConfig";

export default function FinalCTA() {
  return (
    <section className="px-3 pb-3" aria-labelledby="cta-heading">
      <motion.div
        className="panel-dark relative overflow-hidden max-w-screen-2xl mx-auto px-6 md:px-12 py-20 md:py-28 text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        {/* Decorative gold glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse, rgba(200,169,110,0.18) 0%, transparent 70%)",
            filter: "blur(30px)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10">
          <p
            className="mb-3 font-label"
            style={{
              fontSize: "0.66rem",
              fontWeight: 700,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "var(--gold)",
            }}
          >
            733 BARBER SHOP · SIX-FOURS-LES-PLAGES
          </p>

          <h2
            id="cta-heading"
            className="font-editorial text-[var(--sand)]"
            style={{ fontSize: "clamp(2.2rem,5vw,4.2rem)", lineHeight: 1.02 }}
          >
            Prêt pour votre prochaine coupe&nbsp;?
          </h2>

          <p className="mt-4 mx-auto max-w-lg" style={{ color: "var(--sand-soft)" }}>
            Envoyez votre demande de rendez-vous en quelques secondes, ou passez directement au
            salon à Six-Fours-les-Plages.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/rendez-vous" className="btn btn-gold">
              Prendre rendez-vous
            </Link>
            <a
              href={businessConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
              style={{ background: "rgba(255,255,255,0.08)", color: "var(--sand)", border: "1px solid rgba(200,169,110,0.25)" }}
            >
              <MapPin size={14} />
              Itinéraire
            </a>
          </div>

          <p className="mt-6 font-body text-xs" style={{ color: "var(--sand-faint)" }}>
            Note {businessConfig.rating.score}/5 · {businessConfig.rating.count} avis Google ·{" "}
            {businessConfig.address.city}, {businessConfig.address.department}
          </p>
        </div>
      </motion.div>
    </section>
  );
}
