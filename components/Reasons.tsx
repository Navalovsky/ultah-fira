"use client";

import { motion } from "framer-motion";
import config from "@/lib/config";

export default function Reasons() {
  return (
    <section className="relative z-10 mx-auto max-w-3xl px-6 py-28">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7 }}
        className="mb-14 text-center font-display text-3xl italic text-gold-300 sm:text-4xl"
      >
        Beberapa alasan aku sayang kamu
      </motion.h2>

      <div className="space-y-8">
        {config.reasons.map((reason, i) => (
          <motion.div
            key={reason.title}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="flex gap-5 border-b border-cream/10 pb-8"
          >
            <span className="font-display text-2xl italic text-blush-300/70">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="font-display text-xl text-cream sm:text-2xl">
                {reason.title}
              </h3>
              <p className="mt-2 font-body text-sm text-cream/60 sm:text-base">
                {reason.body}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
