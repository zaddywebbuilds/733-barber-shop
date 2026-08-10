import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { verifiedServices } from "../data/servicesData";
import { businessConfig } from "../data/businessConfig";
import FinalCTA from "../components/FinalCTA";

export default function Services() {
  return (
    <>
      <Helmet>
        <title>Prestations — 733 Barber Shop Six-Fours-les-Plages</title>
        <meta name="description" content="Coupe homme, dégradé, taper, coupe+barbe, taille de barbe et contours à Six-Fours-les-Plages. Tarifs et descriptions." />
      </Helmet>

      <main id="main-content" className="pt-28 md:pt-36">
        {/* Aurora background accent */}
        <div className="relative overflow-hidden">
          <div
            className="aurora-orb aurora-orb-pink"
            style={{ width: "40%", aspectRatio: "1", top: "-10%", right: "-5%", position: "absolute" }}
            aria-hidden="true"
          />

          <div className="max-w-screen-2xl mx-auto px-6 md:px-12 relative">
            <motion.div
              className="max-w-2xl mb-14"
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <p className="eyebrow mb-3">Prestations</p>
              <h1
                className="font-editorial text-[var(--sand)]"
                style={{ fontSize: "clamp(2.4rem,5vw,4rem)", lineHeight: 0.98 }}
              >
                Toutes les prestations
              </h1>
              <p className="mt-5 max-w-lg" style={{ color: "var(--sand-soft)" }}>
                Chaque prestation est adaptée à vos cheveux, votre visage et votre style de vie.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
              {verifiedServices.map((service, i) => (
                <motion.article
                  key={service.id}
                  className="svc-card"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                >
                  {/* Image header */}
                  <div className="svc-img-wrap">
                    <img
                      src={service.image}
                      alt={service.name}
                      loading={i < 3 ? "eager" : "lazy"}
                      decoding="async"
                      width="640"
                      height="480"
                    />
                    <div className="svc-img-overlay" aria-hidden="true" />
                    <div className="svc-img-label">
                      <div className="flex items-end justify-between">
                        <h2
                          className="font-editorial text-[var(--sand)] leading-tight"
                          style={{ fontSize: "clamp(1.2rem,2vw,1.5rem)", textShadow: "0 2px 12px rgba(0,0,0,0.9)" }}
                        >
                          {service.name}
                        </h2>
                        {service.price !== null && (
                          <span
                            className="font-editorial shrink-0 ml-3"
                            style={{
                              fontSize: "clamp(1.4rem,2.2vw,1.7rem)",
                              background: "linear-gradient(135deg,#E0C68A,#C9A96E,#A8833A)",
                              WebkitBackgroundClip: "text",
                              WebkitTextFillColor: "transparent",
                              backgroundClip: "text",
                              textShadow: "none",
                              filter: "drop-shadow(0 0 12px rgba(201,169,110,0.5))",
                            }}
                          >
                            {service.price}€
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Card body */}
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--sand-soft)" }}>
                      {service.shortDescription}
                    </p>
                    <div className="mt-5 pt-4" style={{ borderTop: "1px solid var(--border)" }}>
                      <Link to="/rendez-vous" className="btn btn-gold w-full">
                        Réserver
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            <div
              className="rounded-2xl p-6 md:p-8 mb-16"
              style={{
                background: "var(--card-bg)",
                border: "1px solid rgba(201,169,110,0.22)",
                boxShadow: "0 0 30px rgba(201,169,110,0.06)",
              }}
            >
              <p className="eyebrow mb-2">Tarifs</p>
              <p className="font-body text-sm leading-relaxed" style={{ color: "var(--sand-soft)" }}>
                Les tarifs affichés sont indicatifs. Consultez la{" "}
                <a
                  href={businessConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline transition-colors"
                  style={{ color: "var(--gold)" }}
                >
                  fiche Google du salon
                </a>{" "}
                ou contactez directement {businessConfig.displayName} pour les tarifs actualisés.
                La coupe + barbe est à 30€.
              </p>
            </div>
          </div>
        </div>

        <FinalCTA />
      </main>
    </>
  );
}
