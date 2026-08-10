import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { verifiedServices } from "../data/servicesData";

export default function ServicesSection() {
  const services = verifiedServices.slice(0, 6);

  return (
    <section className="py-14 md:py-20" aria-labelledby="services-heading">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow mb-3">Prestations</p>
          <h2 id="services-heading" className="text-[var(--sand)]" style={{ fontSize: "clamp(2rem,4.2vw,3.4rem)" }}>
            Coupe homme &amp; barbe à Six-Fours
          </h2>
          <p className="mt-4" style={{ color: "var(--sand-soft)" }}>
            Du dégradé au contour de barbe — chaque prestation est adaptée à vos cheveux,
            à votre visage et à votre style.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <motion.article
              key={service.id}
              className="svc-card group"
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.09 }}
              aria-labelledby={`svc-${service.id}`}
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
                    <h3
                      id={`svc-${service.id}`}
                      className="font-editorial text-[var(--sand)] leading-tight"
                      style={{ fontSize: "clamp(1.2rem,2vw,1.5rem)", textShadow: "0 2px 12px rgba(0,0,0,0.9)" }}
                    >
                      {service.name}
                    </h3>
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
              <div className="p-5 flex-1 flex flex-col">
                <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--sand-soft)" }}>
                  {service.shortDescription}
                </p>

                <div
                  className="mt-4 pt-3 flex items-center justify-between gap-3"
                  style={{ borderTop: "1px solid var(--border)" }}
                >
                  <Link
                    to="/prestations"
                    className="font-body text-sm font-semibold transition-colors hover:opacity-80"
                    style={{ color: "var(--copper)" }}
                  >
                    En savoir plus →
                  </Link>
                  <Link
                    to="/rendez-vous"
                    className="btn btn-gold"
                    style={{ padding: "0.45rem 1.1rem", minHeight: "36px", fontSize: "0.8rem" }}
                  >
                    Réserver
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link to="/prestations" className="btn btn-outline">
            Toutes les prestations
          </Link>
        </div>
      </div>
    </section>
  );
}
