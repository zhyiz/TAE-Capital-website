"use client";

import { motion } from "framer-motion";

const companies = [
  "OpenAI", "Microsoft", "Apple", "Databricks", "AWS",
  "TikTok", "SAP", "Anthropic", "xAI", "NVIDIA", "Together AI",
];

const universities = [
  "Stanford", "MIT", "UIUC", "CMU", "Caltech",
];

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.8 },
};

export default function About() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-32">
      <motion.div className="max-w-3xl text-center" {...fadeInUp}>
        <h2 className="text-sm tracking-[0.3em] uppercase text-white/40 mb-8">
          About
        </h2>
        <p className="text-2xl md:text-3xl font-light leading-relaxed text-white/90">
          We deploy systematic strategies across global markets, leveraging
          cutting-edge technology and quantitative research to capture alpha.
        </p>
      </motion.div>

      <motion.div
        className="mt-24 text-center"
        {...fadeInUp}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <p className="text-sm tracking-[0.3em] uppercase text-white/40 mb-10">
          Our team comes from
        </p>
        <div className="flex flex-wrap justify-center gap-x-10 gap-y-4 max-w-4xl">
          {companies.map((name) => (
            <span
              key={name}
              className="text-base md:text-lg text-white/30 font-light tracking-wide hover:text-white/60 transition-colors duration-300"
            >
              {name}
            </span>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="mt-16 text-center"
        {...fadeInUp}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <div className="flex flex-wrap justify-center gap-x-10 gap-y-4">
          {universities.map((name) => (
            <span
              key={name}
              className="text-base md:text-lg text-white/30 font-light tracking-wide hover:text-white/60 transition-colors duration-300"
            >
              {name}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
