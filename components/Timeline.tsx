"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import config from "@/lib/config";

function getElapsed(from: Date) {
  const now = new Date();
  let diff = Math.max(0, now.getTime() - from.getTime());

  const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
  const totalHours = Math.floor(diff / (1000 * 60 * 60));
  const totalMinutes = Math.floor(diff / (1000 * 60));
  const years = Math.floor(totalDays / 365.25);

  return { years, totalDays, totalHours, totalMinutes };
}

function formatID(n: number) {
  return n.toLocaleString("id-ID");
}

export default function Timeline() {
  const [elapsed, setElapsed] = useState<ReturnType<typeof getElapsed> | null>(
    null
  );

  useEffect(() => {
    if (config.useManualStats) return;
    const anniversary = new Date(config.anniversaryDate);
    setElapsed(getElapsed(anniversary));
    const id = setInterval(() => setElapsed(getElapsed(anniversary)), 1000);
    return () => clearInterval(id);
  }, []);

  const stats = config.useManualStats
    ? [
        { label: "Tahun", value: formatID(config.manualStats.years) },
        { label: "Hari", value: formatID(config.manualStats.days) },
        { label: "Jam", value: formatID(config.manualStats.hours) },
        { label: "Menit", value: formatID(config.manualStats.minutes) },
      ]
    : elapsed
    ? [
        { label: "Tahun", value: formatID(elapsed.years) },
        { label: "Hari", value: formatID(elapsed.totalDays) },
        { label: "Jam", value: formatID(elapsed.totalHours) },
        { label: "Menit", value: formatID(elapsed.totalMinutes) },
      ]
    : [];

  return (
    <section className="relative z-10 mx-auto max-w-3xl px-6 py-28 text-center">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7 }}
        className="mb-3 font-display text-3xl italic text-gold-300 sm:text-4xl"
      >
        Sudah sejauh ini kita berjalan
      </motion.h2>
      <p className="mb-14 font-body text-sm text-cream/50">
        Terhitung sejak {new Date(config.anniversaryDate).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </p>

      <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="rounded-lg border border-cream/10 bg-dusk-800/50 py-8"
          >
            <div className="font-display text-2xl tabular-nums text-blush-300 sm:text-3xl md:text-4xl">
              {stat.value}
            </div>
            <div className="mt-2 font-body text-xs uppercase tracking-widest text-cream/50">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
