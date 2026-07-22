"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import config from "@/lib/config";

export default function Hero() {
  return (
    <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-4 font-body text-sm uppercase tracking-[0.3em] text-gold-400"
      >
        {config.heroEyebrow}
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15 }}
        className="font-display text-balance text-5xl italic leading-[1.1] text-cream sm:text-6xl md:text-7xl lg:text-8xl"
      >
        Selamat Ulang Tahun,
        <br />
        <span className="not-italic text-blush-300">
          {config.partnerName}
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mx-auto mt-6 max-w-md text-balance font-body text-base text-cream/70 sm:text-lg"
      >
        {config.heroSubtitle}
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-10 flex flex-col items-center gap-2 text-cream/50"
      >
        <span className="font-body text-xs uppercase tracking-widest">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  );
}
