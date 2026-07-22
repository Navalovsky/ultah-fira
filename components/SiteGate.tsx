"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Volume2, VolumeX } from "lucide-react";
import config from "@/lib/config";

export default function SiteGate({ children }: { children: React.ReactNode }) {
  const [entered, setEntered] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasMusic = Boolean(config.musicSrc);

  const handleEnter = () => {
    setEntered(true);
    if (hasMusic && audioRef.current) {
      audioRef.current.play().catch(() => {});
      setPlaying(true);
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setPlaying(!playing);
  };

  return (
    <>
      {hasMusic && <audio ref={audioRef} src={config.musicSrc} loop />}

      <AnimatePresence>
        {!entered && (
          <motion.div
            key="gate"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-dusk-900 px-6 text-center"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(233,195,122,0.12),transparent),radial-gradient(ellipse_50%_40%_at_80%_100%,rgba(201,123,139,0.15),transparent)]"
            />
            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 2.2, repeat: Infinity }}
              className="relative z-10 mb-6 text-rose-400"
            >
              <Heart size={36} fill="currentColor" />
            </motion.div>
            <p className="relative z-10 mb-3 font-body text-sm uppercase tracking-[0.3em] text-gold-400">
              Ada sesuatu untukmu
            </p>
            <h1 className="relative z-10 mb-10 max-w-sm text-balance font-display text-3xl italic text-cream sm:text-4xl">
              Sentuh untuk membuka kejutannya
            </h1>
            <motion.button
              onClick={handleEnter}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="relative z-10 rounded-full border border-gold-400/40 bg-dusk-800/60 px-10 py-4 font-body text-sm uppercase tracking-widest text-gold-300 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.6)] backdrop-blur-sm"
            >
              Buka
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {entered && children}

      {entered && hasMusic && (
        <motion.button
          onClick={toggleMusic}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-6 right-6 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-gold-400/30 bg-dusk-800/80 text-gold-300 shadow-lg backdrop-blur-sm"
          aria-label={playing ? "Jeda musik" : "Putar musik"}
        >
          {playing ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </motion.button>
      )}
    </>
  );
}
