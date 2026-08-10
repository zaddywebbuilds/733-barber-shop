import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { faqData } from "../data/faqData";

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

        <div className="max-w-3xl mx-auto space-y-3">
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
                      background: "rgba(200,169,110,0.12)",
                      color: "var(--gold)",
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
    </section>
  );
}
