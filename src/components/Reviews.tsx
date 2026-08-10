import { motion } from "framer-motion";
import { Star, ArrowUpRight } from "lucide-react";
import { businessConfig } from "../data/businessConfig";
import { reviews } from "../data/reviewsData";

function StarRow({ rating, max = 5, glow = false }: { rating: number; max?: number; glow?: boolean }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} étoiles sur ${max}`}>
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rating && glow ? "star-glow" : ""}
          style={{
            color: i < rating ? "var(--gold)" : "var(--sand-faint)",
            fill: "currentColor",
          }}
        />
      ))}
    </div>
  );
}

const AVATAR_GRADIENTS = [
  "linear-gradient(135deg,#C9A96E,#A8833A)",
  "linear-gradient(135deg,#7AAB82,#4E7A58)",
  "linear-gradient(135deg,#E0C68A,#C9A96E)",
];

export default function Reviews() {
  return (
    <section className="py-14 md:py-20" aria-labelledby="reviews-heading">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow mb-3">Avis clients</p>
          <h2 id="reviews-heading" className="text-[var(--sand)]" style={{ fontSize: "clamp(2rem,4.2vw,3.4rem)" }}>
            Ce que disent les clients
          </h2>

          {/* Overall rating badge */}
          <div
            className="mt-6 inline-flex items-center gap-4 px-6 py-4 rounded-2xl"
            style={{
              background: "var(--card-bg)",
              border: "1px solid rgba(201,169,110,0.25)",
              boxShadow: "0 0 30px rgba(201,169,110,0.08)",
            }}
          >
            <div>
              <p
                className="font-editorial grad-gold"
                style={{ fontSize: "clamp(2.2rem,4vw,3rem)", lineHeight: 1 }}
              >
                {businessConfig.rating.score.toFixed(1)}
              </p>
              <p className="font-label text-[0.6rem] tracking-widest uppercase mt-1" style={{ color: "var(--sand-faint)" }}>
                sur 5
              </p>
            </div>
            <div className="h-10 w-px" style={{ background: "rgba(201,169,110,0.25)" }} />
            <div className="text-left">
              <div className="flex gap-0.5 mb-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="star-glow"
                    style={{ color: "var(--gold)", fill: "currentColor" }}
                  />
                ))}
              </div>
              <p className="font-body text-xs" style={{ color: "var(--sand-soft)" }}>
                {businessConfig.rating.count} avis Google vérifiés
              </p>
            </div>
          </div>
        </motion.div>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {reviews.map((review, i) => (
            <motion.article
              key={review.id}
              className="card flex flex-col p-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.09 }}
              aria-label={`Avis de ${review.author}`}
            >
              {/* Author */}
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-label font-bold text-sm shrink-0"
                  style={{
                    background: AVATAR_GRADIENTS[i % AVATAR_GRADIENTS.length],
                    color: "#fff",
                    boxShadow: `0 0 14px ${i === 0 ? "rgba(201,169,110,0.35)" : i === 1 ? "rgba(122,171,130,0.35)" : "rgba(224,198,138,0.35)"}`,
                  }}
                >
                  {review.authorInitials}
                </div>
                <div>
                  <p className="font-body text-sm font-semibold leading-none" style={{ color: "var(--sand)" }}>
                    {review.author}
                  </p>
                  {review.isLocalGuide && (
                    <p className="font-body text-[0.65rem] mt-0.5" style={{ color: "var(--gold)" }}>
                      Local Guide Google
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between mb-3">
                <StarRow rating={review.rating} glow={review.rating >= 4} />
                <span className="font-body text-xs" style={{ color: "var(--sand-faint)" }}>
                  {review.time}
                </span>
              </div>

              <p className="font-body text-sm leading-relaxed flex-1" style={{ color: "var(--sand-soft)" }}>
                "{review.text}"
              </p>

              <p className="mt-4 font-label text-[0.6rem] tracking-widest uppercase" style={{ color: "var(--sand-faint)" }}>
                Avis Google Maps
              </p>
            </motion.article>
          ))}
        </div>

        {/* Link to all reviews */}
        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="font-body text-sm mb-4" style={{ color: "var(--sand-soft)" }}>
            {businessConfig.rating.count} avis publiés sur Google Maps. Consultez-les tous.
          </p>
          <a
            href={businessConfig.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold"
          >
            Voir tous les avis Google
            <ArrowUpRight size={15} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
