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
            Du dégradé au contour de barbe — chaque prestation est adaptée à vos cheveux, à votre
            visage et à votre style.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <motion.article
              key={service.id}
              className="card flex flex-col group"
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.09 }}
              aria-labelledby={`svc-${service.id}`}
            >
              {/* Emoji header */}
              <div
                className="px-6 pt-7 pb-5 flex items-start justify-between"
                style={{ borderBottom: "1px solid var(--border)" }}
              >
                <div>
                  <p className="text-3xl mb-3" aria-hidden="true">{service.emoji}</p>
                  <h3
                    id={`svc-${service.id}`}
                    className="font-editorial text-[var(--sand)]"
                    style={{ fontSize: "clamp(1.3rem,2vw,1.55rem)" }}
                  >
                    {service.name}
                  </h3>
                </div>
                {service.price !== null && (
                  <span
                    className="font-editorial shrink-0 ml-4 grad-gold"
                    style={{ fontSize: "clamp(1.4rem,2.2vw,1.7rem)" }}
                  >
                    {service.price}€
                  </span>
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--sand-soft)" }}>
                  {service.shortDescription}
                </p>

                <div className="mt-5 pt-4 flex items-center justify-between gap-3" style={{ borderTop: "1px solid var(--border)" }}>
                  <Link
                    to="/prestations"
                    className="font-body text-sm font-semibold transition-colors"
                    style={{ color: "var(--gold-deep)" }}
                  >
                    En savoir plus →
                  </Link>
                  <Link
                    to="/rendez-vous"
                    className="font-label tracking-wider text-xs font-bold px-4 py-2 rounded-full transition-all hover:-translate-y-0.5"
                    style={{ background: "var(--gold)", color: "var(--void)" }}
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
