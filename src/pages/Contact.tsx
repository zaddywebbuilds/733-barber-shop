import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { MapPin, ExternalLink } from "lucide-react";
import { businessConfig } from "../data/businessConfig";
import { Link } from "react-router-dom";

export default function Contact() {
  return (
    <>
      <Helmet>
        <title>Contact — 733 Barber Shop Six-Fours-les-Plages</title>
        <meta name="description" content="Contactez le 733 Barber Shop à Six-Fours-les-Plages. Itinéraire, téléphone et prise de rendez-vous." />
      </Helmet>

      <main id="main-content" className="pt-28 md:pt-36 pb-20">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12">
          <motion.div
            className="max-w-xl mb-14"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="eyebrow mb-3">Contact</p>
            <h1
              className="font-editorial text-[var(--sand)]"
              style={{ fontSize: "clamp(2.4rem,5vw,4rem)", lineHeight: 0.98 }}
            >
              Venez nous voir
            </h1>
            <p className="mt-5" style={{ color: "var(--sand-soft)" }}>
              Pour prendre rendez-vous, utilisez le formulaire ou retrouvez-nous directement au salon.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Info block */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div
                className="p-7 rounded-2xl"
                style={{ background: "var(--card-bg)", border: "1px solid var(--border-gold)" }}
              >
                <p className="eyebrow mb-4">Adresse</p>
                <div className="flex items-start gap-3">
                  <MapPin size={16} className="mt-0.5 shrink-0" style={{ color: "var(--gold)" }} />
                  <div>
                    <p className="font-body font-semibold" style={{ color: "var(--sand)" }}>733 Barber Shop</p>
                    <p className="font-body text-sm" style={{ color: "var(--sand-soft)" }}>
                      {businessConfig.address.postalCode} {businessConfig.address.city}
                    </p>
                    <p className="font-body text-sm" style={{ color: "var(--sand-soft)" }}>
                      {businessConfig.address.department}, France
                    </p>
                  </div>
                </div>
                <a
                  href={businessConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-5 font-label text-xs tracking-widest uppercase transition-colors"
                  style={{ color: "var(--gold)" }}
                >
                  <ExternalLink size={13} /> Ouvrir dans Google Maps
                </a>
              </div>

              {businessConfig.phone.verified && (
                <div
                  className="p-7 rounded-2xl"
                  style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
                >
                  <p className="eyebrow mb-4">Téléphone</p>
                  <a
                    href={`tel:${businessConfig.phone.international}`}
                    className="font-editorial text-2xl transition-colors"
                    style={{ color: "var(--sand)" }}
                  >
                    {businessConfig.phone.display}
                  </a>
                </div>
              )}

              <div
                className="p-7 rounded-2xl"
                style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
              >
                <p className="eyebrow mb-4">Rendez-vous</p>
                <p className="text-sm mb-5" style={{ color: "var(--sand-soft)" }}>
                  Envoyez votre demande via le formulaire. Le salon vous confirmera la date et l'heure.
                </p>
                <Link to="/rendez-vous" className="btn btn-gold">
                  Prendre rendez-vous
                </Link>
              </div>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl overflow-hidden"
              style={{
                minHeight: "380px",
                border: "1px solid var(--border-gold)",
                background: "var(--card-bg)",
              }}
            >
              <iframe
                title="733 Barber Shop sur Google Maps"
                src={businessConfig.googleMapsEmbed}
                className="w-full h-full border-0"
                style={{ minHeight: "380px", filter: "grayscale(0.3) contrast(1.1) brightness(0.85)" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </div>
        </div>
      </main>
    </>
  );
}
