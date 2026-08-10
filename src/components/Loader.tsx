import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timers = [
      setTimeout(() => setDone(true), 1400),
      setTimeout(onComplete, 1850),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[300] grid place-items-center"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 30%, rgba(200,169,110,0.12) 0%, transparent 65%), linear-gradient(170deg,#14141C 0%,#0E0E16 50%,#0A0A0E 100%)",
          }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
        >
          <div className="text-center px-6">
            <motion.p
              className="font-editorial text-[var(--sand)]"
              style={{
                fontSize: "clamp(2.2rem,5vw,3.4rem)",
                letterSpacing: "0.04em",
                fontWeight: 600,
                lineHeight: 1,
              }}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="grad-gold">733</span>
            </motion.p>

            <motion.p
              className="font-label text-[var(--sand-soft)] mt-1"
              style={{ fontSize: "clamp(0.65rem,1.4vw,0.85rem)", letterSpacing: "0.38em" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              BARBER SHOP
            </motion.p>

            <motion.div
              className="mx-auto mt-5 h-[1px] rounded-full"
              style={{ background: "linear-gradient(90deg,transparent,var(--gold),transparent)" }}
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 160, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
            />

            <motion.p
              className="mt-4 font-body text-[var(--gold)]"
              style={{ fontSize: "0.6rem", letterSpacing: "0.3em" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              SIX-FOURS-LES-PLAGES · VAR
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
