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
        <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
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
              Tarifs confirmés par le salon.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
            {verifiedServices.map((service, i) => (
              <motion.article
                key={service.id}
                className="card flex flex-col"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <div
                  className="px-6 pt-7 pb-5 flex items-start justify-between"
                  style={{ borderBottom: "1px solid var(--border)" }}
                >
                  <div>
                    <p className="text-3xl mb-3">{service.emoji}</p>
                    <h2
                      className="font-editorial text-[var(--sand)]"
                      style={{ fontSize: "clamp(1.3rem,2vw,1.55rem)" }}
                    >
                      {service.name}
                    </h2>
                  </div>
                  {service.price !== null && (
                    <span className="font-editorial grad-gold shrink-0 ml-4" style={{ fontSize: "clamp(1.5rem,2.5vw,1.8rem)" }}>
                      {service.price}€
                    </span>
                  )}
                </div>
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
            style={{ background: "var(--card-bg)", border: "1px solid var(--border-gold)" }}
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

        <FinalCTA />
      </main>
    </>
  );
}
