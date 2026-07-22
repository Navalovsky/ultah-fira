"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Mail } from "lucide-react";
import confetti from "canvas-confetti";
import config from "@/lib/config";

export default function LoveLetter() {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
    const colors = ["#e8c37a", "#f3b6c3", "#c97b8b", "#fdf3ec"];
    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.6 },
      colors,
      scalar: 0.9,
    });
    setTimeout(() => {
      confetti({
        particleCount: 60,
        spread: 100,
        origin: { y: 0.5 },
        colors,
        scalar: 0.7,
      });
    }, 250);
  };

  return (
    <section className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-6 py-28 text-center">
      <AnimatePresence mode="wait">
        {!open ? (
          <motion.button
            key="envelope"
            onClick={handleOpen}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ scale: 1.04, rotate: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.5 }}
            className="group flex flex-col items-center gap-5 rounded-lg border border-gold-400/30 bg-dusk-800/60 px-10 py-14 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.6)] backdrop-blur-sm"
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 2.4, repeat: Infinity }}
              className="rounded-full bg-gold-400/15 p-5 text-gold-300 transition-colors group-hover:bg-gold-400/25"
            >
              <Mail size={32} />
            </motion.div>
            <span className="font-display text-xl italic text-cream sm:text-2xl">
              {config.letterButtonLabel}
            </span>
          </motion.button>
        ) : (
          <motion.div
            key="letter"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="rounded-lg border border-gold-400/20 bg-dusk-800/70 px-8 py-12 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.6)] backdrop-blur-sm sm:px-14"
          >
            <Heart className="mx-auto mb-6 text-rose-400" size={28} />
            <div className="space-y-5 text-left font-body text-base leading-relaxed text-cream/85 sm:text-lg">
              {config.loveLetter.map((para, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 + i * 0.35, duration: 0.6 }}
                >
                  {para}
                </motion.p>
              ))}
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                delay: 0.3 + config.loveLetter.length * 0.35 + 0.2,
                duration: 0.6,
              }}
              className="mt-8 text-right font-hand text-2xl text-blush-300"
            >
              — {config.yourName}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
