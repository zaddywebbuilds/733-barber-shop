import { motion } from "framer-motion";
import { sectionPhotos } from "../data/images";

const panels = [
  {
    title: "La coupe",
    body: "Forme travaillée en fonction du visage, du cheveu et du résultat recherché. Pas de coupe standard — une lecture du profil.",
    img: sectionPhotos.manifesto1,
    alt: "Barber au travail — coupe précise",
  },
  {
    title: "La transition",
    body: "Un dégradé réussi ne montre pas ses étapes. Contraste maîtrisé, passage progressif, résultat qui dure.",
    img: sectionPhotos.manifesto2,
    alt: "Dégradé précis réalisé à la tondeuse",
  },
  {
    title: "Les contours",
    body: "La ligne finale structure toute la coupe. C'est là que se joue la netteté — et que se remarque la différence.",
    img: sectionPhotos.manifesto3,
    alt: "Contours nets — finition au rasoir",
  },
];

const marqueeItems = [
  "✂ COUPE",
  "⚡ DÉGRADÉ",
  "📐 TAPER",
  "💈 COUPE + BARBE",
  "🪒 BARBE",
  "✨ CONTOURS",
];

export default function ManifestoSection() {
  return (
    <section className="py-10 md:py-14" aria-labelledby="manifesto-heading">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          className="max-w-2xl mx-auto text-center mb-14"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow mb-3">Le manifeste</p>
          <h2
            id="manifesto-heading"
            className="text-[var(--sand)]"
            style={{ fontSize: "clamp(2rem,4.2vw,3.6rem)" }}
          >
            Une coupe se remarque{" "}
            <span className="font-editorial italic grad-gold">sous tous les angles.</span>
          </h2>
          <p className="mt-5 leading-relaxed max-w-md mx-auto" style={{ color: "var(--sand-soft)" }}>
            Le profil, la nuque, les contours, les transitions — chaque détail compte.
            Au 733, on prend le temps.
          </p>

          <div className="mt-7 flex flex-wrap gap-2 justify-center">
            {["Dégradé", "Taper", "Contours", "Barbe", "Nuque", "Finition"].map((t, i) => (
              <span
                key={t}
                className="chip font-label tracking-wider text-xs"
                style={{
                  borderColor: i % 2 === 0 ? "rgba(0,191,165,0.25)" : "rgba(201,169,110,0.22)",
                  background: i % 2 === 0 ? "rgba(0,191,165,0.07)" : "rgba(201,169,110,0.06)",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>

        {/* 3-panel grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 overflow-hidden rounded-[var(--r-lg)]">
          {panels.map((panel, i) => (
            <motion.article
              key={panel.title}
              className="flex flex-col"
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
            >
              <div className="media aspect-[3/4] rounded-none">
                <img
                  src={panel.img}
                  alt={panel.alt}
                  loading="lazy"
                  decoding="async"
                  width="450"
                  height="600"
                />
                <div
                  className="absolute inset-0 flex items-end p-5"
                  style={{
                    background:
                      i === 0
                        ? "linear-gradient(180deg,transparent 45%,rgba(0,191,165,0.12) 72%,rgba(0,0,0,0.88) 100%)"
                        : i === 1
                        ? "linear-gradient(180deg,transparent 45%,rgba(201,169,110,0.12) 72%,rgba(0,0,0,0.88) 100%)"
                        : "linear-gradient(180deg,transparent 45%,rgba(0,191,165,0.10) 72%,rgba(0,0,0,0.88) 100%)",
                  }}
                >
                  <div>
                    <p className="font-editorial text-[var(--sand)] text-xl leading-tight mb-1">
                      {panel.title}
                    </p>
                    <p className="font-body text-xs leading-relaxed" style={{ color: "var(--sand-soft)" }}>
                      {panel.body}
                    </p>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* ── Scrolling marquee strip ── */}
      <div className="mt-14 marquee-outer" aria-hidden="true">
        <div className="marquee-track">
          {[...Array(2)].map((_, gi) =>
            marqueeItems.map((item, i) => (
              <span
                key={`${gi}-${i}`}
                className="font-editorial shrink-0 inline-flex items-center"
                style={{
                  fontSize: "clamp(1.5rem,3vw,2.4rem)",
                  color: i % 2 === 0 ? "var(--gold)" : "var(--copper)",
                  opacity: 0.55,
                  padding: "0 1.8rem",
                }}
              >
                {item}
                <span
                  style={{
                    display: "inline-block",
                    marginLeft: "1.8rem",
                    color: "var(--sand-faint)",
                    opacity: 0.4,
                    fontSize: "0.8em",
                  }}
                >
                  ·
                </span>
              </span>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
