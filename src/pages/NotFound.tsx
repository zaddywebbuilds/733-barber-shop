import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page introuvable — 733 Barber Shop</title>
      </Helmet>
      <main
        id="main-content"
        className="min-h-svh flex flex-col items-center justify-center text-center px-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p
            className="font-editorial grad-gold mb-4"
            style={{ fontSize: "clamp(5rem,15vw,10rem)", lineHeight: 1 }}
          >
            404
          </p>
          <p className="eyebrow mb-6">Page introuvable</p>
          <p className="mb-8" style={{ color: "var(--sand-soft)", maxWidth: "36ch", margin: "0 auto 2rem" }}>
            Cette page n'existe pas ou a été déplacée.
          </p>
          <Link to="/" className="btn btn-gold">
            Retour à l'accueil
          </Link>
        </motion.div>
      </main>
    </>
  );
}
