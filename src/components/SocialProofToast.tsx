import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, X } from "lucide-react";
import { positiveReviews } from "../data/reviewsData";

export default function SocialProofToast() {
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  const advance = useCallback(() => {
    setVisible(false);
    setTimeout(() => {
      setIndex((i) => (i + 1) % positiveReviews.length);
      setVisible(true);
    }, 600);
  }, []);

  useEffect(() => {
    if (dismissed || positiveReviews.length === 0) return;
    const show = setTimeout(() => setVisible(true), 3500);
    return () => clearTimeout(show);
  }, [dismissed]);

  useEffect(() => {
    if (!visible || dismissed) return;
    const cycle = setInterval(advance, 9000);
    return () => clearInterval(cycle);
  }, [visible, dismissed, advance]);

  if (dismissed || positiveReviews.length === 0) return null;

  const review = positiveReviews[index];

  return (
    <div className="fixed bottom-24 left-4 z-50 max-w-[280px] pointer-events-none lg:bottom-6">
      <AnimatePresence>
        {visible && (
          <motion.div
            key={review.id}
            className="pointer-events-auto"
            initial={{ opacity: 0, x: -24, y: 8 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: -16, y: 4 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <div
              className="relative rounded-2xl p-4 pr-8"
              style={{
                background: "rgba(18,18,24,0.92)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(200,169,110,0.22)",
                boxShadow: "0 16px 48px rgba(0,0,0,0.55), 0 0 0 1px rgba(200,169,110,0.06) inset",
              }}
            >
              <button
                onClick={() => setDismissed(true)}
                className="absolute top-2.5 right-2.5 text-[var(--sand-faint)] hover:text-[var(--sand)] transition-colors"
                aria-label="Fermer"
              >
                <X size={13} />
              </button>

              <div className="flex items-center gap-2.5 mb-2">
                {/* Avatar */}
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-label font-bold text-xs"
                  style={{ background: "var(--gold-deep)", color: "#fff" }}
                >
                  {review.authorInitials}
                </div>

                <div className="min-w-0">
                  <p className="font-body text-[0.72rem] font-semibold text-[var(--sand)] leading-none truncate">
                    {review.author}
                  </p>
                  <p className="font-body text-[0.62rem] text-[var(--sand-faint)] mt-0.5">
                    {review.time}
                  </p>
                </div>
              </div>

              {/* Stars */}
              <div className="flex gap-0.5 mb-2">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} size={11} className="star" />
                ))}
              </div>

              <p className="font-body text-[0.72rem] text-[var(--sand-soft)] leading-relaxed line-clamp-3">
                "{review.text}"
              </p>

              <p className="mt-2 font-label text-[0.6rem] tracking-widest uppercase text-[var(--gold)] opacity-70">
                Avis Google Maps · 733 Barber Shop
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
