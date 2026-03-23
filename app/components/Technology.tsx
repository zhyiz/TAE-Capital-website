"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function AnimatedNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 2000;
    const startTime = Date.now();

    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.floor(eased * value));
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {display.toLocaleString()}{suffix}
    </span>
  );
}

const stats = [
  { label: "Markets Traded", value: 150, suffix: "+" },
  { label: "Trades Per Day", value: 500000, suffix: "+" },
  { label: "Uptime", value: 99, suffix: ".99%" },
  { label: "Latency (μs)", value: 50, suffix: "" },
];

export default function Technology() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-32">
      <motion.h2
        className="text-sm tracking-[0.3em] uppercase text-white/40 mb-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        Technology
      </motion.h2>

      <motion.p
        className="text-lg md:text-xl text-white/50 font-light text-center max-w-2xl mb-20"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        Our infrastructure is built for speed, reliability, and scale.
        Co-located servers, custom networking stacks, and real-time risk management.
      </motion.p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-12 max-w-4xl w-full">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
          >
            <div className="text-3xl md:text-4xl font-light text-white/90 font-mono">
              <AnimatedNumber value={s.value} suffix={s.suffix} />
            </div>
            <div className="text-xs tracking-[0.2em] uppercase text-white/30 mt-3">
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
