import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { faqData } from "../data/faqData";
import { sectionPhotos } from "../data/images";

export default function FAQ() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section className="py-14 md:py-20" aria-labelledby="faq-heading">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow mb-3">FAQ</p>
          <h2 id="faq-heading" className="text-[var(--sand)]" style={{ fontSize: "clamp(2rem,4.2vw,3.4rem)" }}>
            Questions fréquentes
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-[5fr_8fr] gap-8 md:gap-12 items-start">
          {/* Photo stack — uses photos 12 & 13 */}
          <motion.div
            className="hidden md:flex flex-col gap-4"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div
              className="media rounded-[var(--r-lg)]"
              style={{ aspectRatio: "3/4", border: "1px solid rgba(201,169,110,0.18)" }}
            >
              <img
                src={sectionPhotos.faq1}
                alt="733 Barber Shop — intérieur"
                loading="lazy"
                decoding="async"
              />
              <div
                className="absolute inset-0 rounded-[var(--r-lg)]"
                style={{
                  background: "linear-gradient(135deg, rgba(201,169,110,0.08) 0%, transparent 55%)",
                  pointerEvents: "none",
                }}
                aria-hidden="true"
              />
            </div>
            <div
              className="media rounded-[var(--r-lg)]"
              style={{ aspectRatio: "4/3", border: "1px solid rgba(122,171,130,0.15)" }}
            >
              <img
                src={sectionPhotos.faq2}
                alt="733 Barber Shop — détail"
                loading="lazy"
                decoding="async"
              />
              <div
                className="absolute inset-0 rounded-[var(--r-lg)]"
                style={{
                  background: "linear-gradient(135deg, transparent 45%, rgba(122,171,130,0.08) 100%)",
                  pointerEvents: "none",
                }}
                aria-hidden="true"
              />
            </div>
          </motion.div>

          {/* Accordion */}
          <div className="space-y-3">
            {faqData.map((faq, i) => {
              const isOpen = open === faq.id;
              return (
                <motion.div
                  key={faq.id}
                  className="card"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.06 }}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : faq.id)}
                    className="w-full flex items-center justify-between gap-4 text-left px-6 py-5"
                    aria-expanded={isOpen}
                  >
                    <span className="font-body font-semibold text-sm md:text-base" style={{ color: "var(--sand)" }}>
                      {faq.question}
                    </span>
                    <span
                      className="shrink-0 grid place-items-center w-7 h-7 rounded-full"
                      style={{
                        background: isOpen ? "rgba(201,169,110,0.18)" : "rgba(201,169,110,0.10)",
                        color: "var(--gold)",
                        border: `1px solid ${isOpen ? "rgba(201,169,110,0.35)" : "transparent"}`,
                        transition: "all 0.25s",
                      }}
                      aria-hidden="true"
                    >
                      {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        style={{ overflow: "hidden" }}
                      >
                        <p className="px-6 pb-5 text-sm leading-relaxed" style={{ color: "var(--sand-soft)" }}>
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
