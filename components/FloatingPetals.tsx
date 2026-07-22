"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

// A handful of soft, blurred shapes drifting slowly — ambient, not distracting.
export default function FloatingPetals() {
  const petals = useMemo(
    () =>
      Array.from({ length: 14 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 10 + Math.random() * 18,
        delay: Math.random() * 6,
        duration: 14 + Math.random() * 10,
        opacity: 0.25 + Math.random() * 0.35,
        hue: Math.random() > 0.5 ? "bg-blush-300" : "bg-gold-400",
      })),
    []
  );

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {petals.map((p) => (
        <motion.span
          key={p.id}
          className={`absolute rounded-full blur-[2px] ${p.hue}`}
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 1.3,
            opacity: p.opacity,
            top: "-5%",
          }}
          animate={{
            y: ["0vh", "110vh"],
            x: [0, 20, -15, 0],
            rotate: [0, 90, 180, 270, 360],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
