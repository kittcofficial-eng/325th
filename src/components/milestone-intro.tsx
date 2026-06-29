import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { ConfettiBurst } from "./confetti-burst";

type Props = {
  onComplete: () => void;
};

export function MilestoneIntro({ onComplete }: Props) {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const total = reduce ? 1200 : 4500;
    const confettiAt = reduce ? 0 : 1800;
    const t1 = window.setTimeout(() => setShowConfetti(true), confettiAt);
    const t2 = window.setTimeout(() => setVisible(false), total);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [reduce]);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-50 flex items-center justify-center bg-transparent"
          initial={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.7, 0, 0.3, 1] }}
        >
          <div className="relative flex w-full max-w-3xl flex-col items-center px-6 text-center">
            <motion.h1
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="font-display tm-shimmer bg-gradient-to-r from-[#A8813A] via-[#F5D98C] to-[#A8813A] bg-clip-text text-[clamp(8rem,22vw,16rem)] font-bold leading-none text-transparent drop-shadow-[0_0_40px_rgba(168,129,58,0.35)]"
              style={{ WebkitTextFillColor: "transparent" }}
            >
              325
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.7 }}
              className="mt-2 font-display text-lg tracking-[0.35em] text-[#E8D7A8] uppercase sm:text-xl"
            >
              325th Milestone Meeting
            </motion.p>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.5, duration: 0.9, ease: "easeOut" }}
              className="mx-auto mt-8 h-px w-64 origin-left bg-gradient-to-r from-transparent via-[#A8813A] to-transparent sm:w-96"
            />

            <div className="relative mt-8 h-2 w-full">
              {showConfetti && <ConfettiBurst />}
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.4, duration: 0.8 }}
              className="mt-6 font-display text-2xl italic text-white/90 sm:text-3xl"
            >
              Where Leaders Are Made
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}