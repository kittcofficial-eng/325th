import { motion, useReducedMotion } from "motion/react";
import { useMemo } from "react";

type Props = {
  count?: number;
  durationMs?: number;
};

const COLORS = ["#A8813A", "#772432", "#D4AF6A", "#5C1A26"];

export function ConfettiBurst({ count = 30, durationMs = 1200 }: Props) {
  const reduce = useReducedMotion();
  const pieces = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const distance = 120 + Math.random() * 180;
      return {
        id: i,
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
        rotate: Math.random() * 540 - 270,
        color: COLORS[i % COLORS.length],
        size: 6 + Math.random() * 6,
        delay: Math.random() * 0.08,
      };
    });
  }, [count]);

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
          }}
        />
      ))}
    </div>
  );
}