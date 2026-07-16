import { motion, useReducedMotion } from "motion/react";
import { useMemo, useEffect, useState } from "react";

type Props = {
  count?: number;
  durationMs?: number;
};

const COLORS = ["#A8813A", "#772432", "#D4AF6A", "#5C1A26"];

/** Halve the particle count on small / mobile screens to avoid overloading the GPU */
function useMobileParticleCount(base: number) {
  const [count, setCount] = useState(base);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    setCount(mq.matches ? Math.ceil(base / 2) : base);
    const handler = (e: MediaQueryListEvent) =>
      setCount(e.matches ? Math.ceil(base / 2) : base);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [base]);
  return count;
}

export function ConfettiBurst({ count = 30, durationMs = 1200 }: Props) {
  const reduce = useReducedMotion();
  const mobileCount = useMobileParticleCount(count);
  const pieces = useMemo(() => {
    return Array.from({ length: mobileCount }).map((_, i) => {
      const angle = (Math.PI * 2 * i) / mobileCount + Math.random() * 0.4;
      const distance = 100 + Math.random() * 160;
      return {
        id: i,
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
        rotate: Math.random() * 360 - 180,
        color: COLORS[i % COLORS.length],
        size: 5 + Math.random() * 5,
        delay: Math.random() * 0.06,
      };
    });
  }, [mobileCount]);

  if (reduce) return null;

  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 1 }}
          animate={{
            x: p.x,
            y: p.y,
            opacity: 0,
            rotate: p.rotate,
            scale: 0.6,
          }}
          transition={{
            duration: durationMs / 1000,
            ease: "easeOut",
            delay: p.delay,
          }}
          style={{
            position: "absolute",
            width: p.size,
            height: p.size * 0.4,
            backgroundColor: p.color,
            borderRadius: 2,
            willChange: "transform, opacity",
          }}
        />
      ))}
    </div>
  );
}