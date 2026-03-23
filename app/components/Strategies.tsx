"use client";

import { motion } from "framer-motion";

const strategies = [
  {
    name: "Digital Asset Market Making",
    tagline: "High-frequency liquidity provision across crypto markets",
    description:
      "Proprietary market-making algorithms providing continuous liquidity across 50+ digital asset venues with sub-millisecond execution.",
    icon: "01",
  },
  {
    name: "Event-Driven Alpha",
    tagline: "NLP-powered systematic news trading strategies",
    description:
      "Real-time natural language processing of global news feeds, earnings calls, and social sentiment to generate systematic trading signals.",
    icon: "02",
  },
  {
    name: "Statistical Equity Arbitrage",
    tagline: "Quantitative alpha generation in micro-cap equities",
    description:
      "Multi-factor statistical models exploiting mean-reversion and momentum patterns across thousands of equity instruments.",
    icon: "03",
  },
  {
    name: "Prediction Market Intelligence",
    tagline: "Cross-market information arbitrage & probabilistic pricing",
    description:
      "Advanced probabilistic models identifying mispriced contracts and cross-platform arbitrage opportunities in prediction markets.",
    icon: "04",
  },
];

export default function Strategies() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-32">
      <motion.h2
        className="text-sm tracking-[0.3em] uppercase text-white/40 mb-20"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        Strategies
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl w-full">
        {strategies.map((s, i) => (
          <motion.div
            key={s.name}
            className="group border border-white/10 rounded-lg p-8 hover:border-white/25 transition-all duration-500 hover:bg-white/[0.02]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
          >
            <span className="text-xs text-white/20 font-mono">{s.icon}</span>
            <h3 className="text-xl font-medium mt-3 mb-2 text-white/90 group-hover:text-white transition-colors">
              {s.name}
            </h3>
            <p className="text-sm text-white/40 mb-4">{s.tagline}</p>
            <p className="text-sm text-white/25 leading-relaxed group-hover:text-white/40 transition-colors duration-500">
              {s.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
