"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import ParticleBackground from "./ParticleBackground";

export default function Hero() {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
      <ParticleBackground />

      <motion.div
        className="relative z-10 flex flex-col items-center gap-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo.svg"
          alt="TAE Capital"
          width={320}
          height={96}
          className="text-white"
          style={{ color: "white" }}
        />

        <motion.p
          className="text-lg md:text-xl tracking-[0.3em] uppercase text-white/60 font-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          Quantitative Trading &middot; Systematic Alpha
        </motion.p>
      </motion.div>

      <motion.div
        className="absolute bottom-10 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-white/30 to-transparent" />
      </motion.div>
    </section>
  );
}
