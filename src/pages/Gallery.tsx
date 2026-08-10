import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { galleryPhotos } from "../data/images";

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const prev = () => setLightbox((i) => (i !== null ? (i - 1 + galleryPhotos.length) % galleryPhotos.length : null));
  const next = () => setLightbox((i) => (i !== null ? (i + 1) % galleryPhotos.length : null));

  return (
    <>
      <Helmet>
        <title>Galerie — 733 Barber Shop Six-Fours-les-Plages</title>
        <meta name="description" content="Photos du salon et des réalisations du 733 Barber Shop à Six-Fours-les-Plages." />
      </Helmet>

      <main id="main-content" className="pt-28 md:pt-36 pb-20">
        <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
          <motion.div
            className="max-w-2xl mb-12"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="eyebrow mb-3">Galerie</p>
            <h1
              className="font-editorial text-[var(--sand)]"
              style={{ fontSize: "clamp(2.4rem,5vw,4rem)", lineHeight: 0.98 }}
            >
              Le salon en images
            </h1>
            <p className="mt-4" style={{ color: "var(--sand-soft)" }}>
              Ambiance, réalisations et cadre du 733 Barber Shop à Six-Fours-les-Plages.
            </p>
          </motion.div>

          {/* Masonry-style grid */}
          <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
            {galleryPhotos.map((src, i) => (
              <motion.button
                key={i}
                className="w-full media block cursor-pointer rounded-[var(--r-md)] overflow-hidden focus:outline-none focus-visible:ring-2"
                style={{ breakInside: "avoid" }}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: Math.min(i * 0.05, 0.5) }}
                onClick={() => setLightbox(i)}
                aria-label={`Voir la photo ${i + 1}`}
              >
                <img
                  src={src}
                  alt={`733 Barber Shop — photo ${i + 1}`}
                  loading={i < 4 ? "eager" : "lazy"}
                  decoding="async"
                  className="w-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </motion.button>
            ))}
          </div>
        </div>
      </main>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="fixed inset-0 z-[200] flex items-center justify-center"
            style={{ background: "rgba(0,0,0,0.94)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-4 right-4 chip z-10"
              onClick={() => setLightbox(null)}
              aria-label="Fermer"
            >
              <X size={18} />
            </button>
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 chip z-10"
              onClick={(e) => { e.stopPropagation(); prev(); }}
              aria-label="Photo précédente"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 chip z-10"
              onClick={(e) => { e.stopPropagation(); next(); }}
              aria-label="Photo suivante"
            >
              <ChevronRight size={20} />
            </button>

            <motion.img
              key={lightbox}
              src={galleryPhotos[lightbox]}
              alt={`733 Barber Shop — photo ${lightbox + 1}`}
              className="max-h-[90svh] max-w-[90vw] object-contain rounded-2xl"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            />

            <p className="absolute bottom-4 font-label text-xs tracking-widest uppercase" style={{ color: "var(--sand-faint)" }}>
              {lightbox + 1} / {galleryPhotos.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
