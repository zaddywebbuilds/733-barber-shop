import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { galleryPhotos } from "../data/images";

export default function GalleryStrip() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "left" ? -320 : 320, behavior: "smooth" });
  };

  const prev = () => setLightbox((i) => (i !== null ? (i - 1 + galleryPhotos.length) % galleryPhotos.length : null));
  const next = () => setLightbox((i) => (i !== null ? (i + 1) % galleryPhotos.length : null));

  return (
    <section className="py-14 md:py-20" aria-labelledby="gallery-strip-heading">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 mb-8">
        <motion.div
          className="flex items-end justify-between"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <p className="eyebrow mb-2">Galerie</p>
            <h2
              id="gallery-strip-heading"
              className="text-[var(--sand)]"
              style={{ fontSize: "clamp(1.8rem,3.5vw,2.8rem)" }}
            >
              Le salon en images
            </h2>
          </div>
          <div className="flex gap-2 shrink-0">
            <button
              onClick={() => scroll("left")}
              className="chip p-2 min-h-0 h-10 w-10 flex items-center justify-center"
              aria-label="Précédent"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => scroll("right")}
              className="chip p-2 min-h-0 h-10 w-10 flex items-center justify-center"
              aria-label="Suivant"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Horizontal scrolling strip */}
      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto no-scrollbar px-6 md:px-12"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {galleryPhotos.map((src, i) => (
          <motion.button
            key={i}
            className="shrink-0 media rounded-[var(--r-md)] overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2"
            style={{
              width: "clamp(200px, 26vw, 320px)",
              aspectRatio: "3/4",
              scrollSnapAlign: "start",
            }}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: Math.min(i * 0.06, 0.4) }}
            onClick={() => setLightbox(i)}
            aria-label={`Voir la photo ${i + 1}`}
          >
            <img
              src={src}
              alt={`733 Barber Shop — photo ${i + 1}`}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </motion.button>
        ))}
      </div>

      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 mt-8 text-center">
        <Link to="/galerie" className="btn btn-outline">
          Voir toute la galerie
        </Link>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="fixed inset-0 z-[200] flex items-center justify-center"
            style={{ background: "rgba(0,0,0,0.92)" }}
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

            <p
              className="absolute bottom-4 font-label text-xs tracking-widest uppercase"
              style={{ color: "var(--sand-faint)" }}
            >
              {lightbox + 1} / {galleryPhotos.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
