import { motion } from "framer-motion";
import { MapPin, ExternalLink } from "lucide-react";
import { businessConfig } from "../data/businessConfig";

export default function LocationSection() {
  return (
    <section
      className="py-14 md:py-20"
      style={{ background: "var(--surface)" }}
      aria-labelledby="location-heading"
    >
      <div className="max-w-screen-2xl mx-auto px-6 md:px-10">
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow mb-4">Localisation</p>
          <h2
            id="location-heading"
            className="font-editorial text-[var(--sand)]"
            style={{ fontSize: "clamp(2.4rem,5vw,4.2rem)", lineHeight: 0.96 }}
          >
            Votre prochaine coupe{" "}
            <span className="italic grad-gold">est à Six-Fours</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-start">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-8 flex items-start gap-3">
              <MapPin size={16} className="mt-1 shrink-0" style={{ color: "var(--gold)" }} />
              <div>
                <p className="font-label font-bold tracking-widest uppercase mb-1" style={{ color: "var(--sand)" }}>
                  733 Barber Shop
                </p>
                {businessConfig.address.street && (
                  <p className="font-body text-sm" style={{ color: "var(--sand-soft)" }}>
                    {businessConfig.address.street}
                  </p>
                )}
                <p className="font-body text-sm" style={{ color: "var(--sand-soft)" }}>
                  {businessConfig.address.postalCode} {businessConfig.address.city}
                </p>
                <p className="font-body text-sm" style={{ color: "var(--sand-soft)" }}>
                  {businessConfig.address.department}, {businessConfig.address.country}
                </p>
              </div>
            </div>

            {businessConfig.phone.verified && businessConfig.phone.display && (
              <div className="mb-8">
                <a
                  href={`tel:${businessConfig.phone.international}`}
                  className="flex items-center gap-3 transition-colors"
                  style={{ color: "var(--sand-soft)" }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.64A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                  <span className="font-body text-sm">{businessConfig.phone.display}</span>
                </a>
              </div>
            )}

            <a
              href={businessConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold inline-flex"
              aria-label="Obtenir l'itinéraire vers 733 Barber Shop"
            >
              Obtenir l'itinéraire
              <ExternalLink size={14} />
            </a>

            <p
              className="font-label text-[9px] tracking-wider uppercase mt-4"
              style={{ color: "var(--sand-faint)" }}
            >
              {businessConfig.address.coordinates.latitude}° N,{" "}
              {businessConfig.address.coordinates.longitude}° E
            </p>
          </motion.div>

          {/* Map embed */}
          <motion.div
            className="relative overflow-hidden rounded-[var(--r-lg)]"
            style={{
              aspectRatio: "4/3",
              border: "1px solid var(--border-gold)",
              background: "var(--card-bg)",
            }}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Grid lines */}
            <div className="absolute inset-0 pointer-events-none z-10">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={`h${i}`}
                  className="absolute w-full h-px"
                  style={{ top: `${12.5 * i}%`, background: "rgba(200,169,110,0.06)" }}
                />
              ))}
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={`v${i}`}
                  className="absolute h-full w-px"
                  style={{ left: `${12.5 * i}%`, background: "rgba(200,169,110,0.06)" }}
                />
              ))}
            </div>

            <iframe
              title="733 Barber Shop — Six-Fours-les-Plages sur Google Maps"
              src={businessConfig.googleMapsEmbed}
              className="w-full h-full border-0"
              style={{ filter: "grayscale(0.4) contrast(1.1) brightness(0.88)" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              aria-label="Carte Google Maps — 733 Barber Shop, Six-Fours-les-Plages"
            />

            <div
              className="absolute bottom-0 left-0 right-0 h-[2px] z-20"
              style={{ background: "linear-gradient(90deg, var(--gold-deep), var(--gold))" }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
