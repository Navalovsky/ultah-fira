"use client";

import { motion } from "framer-motion";
import config from "@/lib/config";

// Deterministic pseudo-random tilt per card so it looks hand-placed,
// but stays stable between server and client render.
const tilts = [-6, 4, -3, 7, -8, 3, 5, -4];
const gradients = [
  "from-rose-500/40 via-dusk-800 to-blush-300/20",
  "from-gold-500/30 via-dusk-800 to-rose-400/20",
  "from-blush-400/30 via-dusk-800 to-gold-400/20",
  "from-sage/20 via-dusk-800 to-rose-400/20",
];

export default function Gallery() {
  return (
    <section className="relative z-10 mx-auto max-w-5xl px-6 py-28">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7 }}
        className="mb-4 text-center font-display text-3xl italic text-gold-300 sm:text-4xl"
      >
        Sedikit kenangan kita
      </motion.h2>
      <p className="mx-auto mb-16 max-w-md text-center font-body text-sm text-cream/50">
        {" "}
        <code className="text-cream/70"></code>
      </p>

      <div className="grid grid-cols-2 gap-x-6 gap-y-14 sm:grid-cols-3">
        {config.photos.map((photo, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30, rotate: 0 }}
            whileInView={{
              opacity: 1,
              y: 0,
              rotate: tilts[i % tilts.length],
            }}
            viewport={{ once: true, amount: 0.4 }}
            whileHover={{ rotate: 0, scale: 1.05, zIndex: 10 }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
            className="group relative mx-auto w-full max-w-[220px] cursor-default rounded-sm bg-cream p-3 pb-10 shadow-[0_15px_35px_-10px_rgba(0,0,0,0.5)]"
          >
            <div
              className={`relative aspect-square w-full overflow-hidden bg-gradient-to-br ${
                gradients[i % gradients.length]
              }`}
            >
              {photo.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <span className="font-hand text-2xl text-cream/70">
                    ♡
                  </span>
                </div>
              )}
            </div>
            <p className="absolute bottom-2 left-0 right-0 text-center font-hand text-lg text-dusk-900/80">
              {photo.caption}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
