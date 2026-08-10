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
              "radial-gradient(ellipse 65% 55% at 30% 30%, rgba(201,169,110,0.10) 0%, transparent 55%), " +
              "radial-gradient(ellipse 55% 50% at 75% 70%, rgba(122,171,130,0.07) 0%, transparent 55%), " +
              "radial-gradient(ellipse 40% 40% at 55% 45%, rgba(150,112,64,0.06) 0%, transparent 52%), " +
              "linear-gradient(170deg, #192318 0%, #0D1A11 100%)",
          }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
        >
          <div className="text-center px-6">
            <motion.p
              className="font-editorial grad-gold"
              style={{
                fontSize: "clamp(2.4rem,5.5vw,3.8rem)",
                letterSpacing: "0.04em",
                fontWeight: 600,
                lineHeight: 1,
              }}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              733
            </motion.p>

            <motion.p
              className="font-label mt-1"
              style={{
                fontSize: "clamp(0.65rem,1.4vw,0.85rem)",
                letterSpacing: "0.38em",
                color: "var(--sand-soft)",
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              BARBER SHOP
            </motion.p>

            <motion.div
              className="mx-auto mt-5 h-[1.5px] rounded-full"
              style={{
                background:
                  "linear-gradient(90deg, transparent, var(--gold), var(--purple), var(--copper), transparent)",
              }}
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 180, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
            />

            <motion.p
              className="mt-4 font-body"
              style={{ fontSize: "0.6rem", letterSpacing: "0.3em", color: "var(--gold)" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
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
