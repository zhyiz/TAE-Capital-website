"use client";

import { motion } from "framer-motion";
import { type IconType } from "react-icons";
import {
  SiOpenai,
  SiApple,
  SiDatabricks,
  SiTiktok,
  SiSap,
  SiAnthropic,
  SiNvidia,
} from "react-icons/si";

/* Custom SVG logos for brands not in react-icons */

function MicrosoftLogo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 23 23" fill="currentColor">
      <rect x="0" y="0" width="11" height="11" />
      <rect x="12" y="0" width="11" height="11" />
      <rect x="0" y="12" width="11" height="11" />
      <rect x="12" y="12" width="11" height="11" />
    </svg>
  );
}

function AwsLogo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size * 1.6} height={size} viewBox="0 0 64 40" fill="currentColor">
      <path d="M18.9 21.6c0 .8.1 1.4.2 1.9.2.5.4 1 .7 1.6.1.2.2.4.2.5 0 .2-.1.4-.4.6l-1.3.9c-.2.1-.3.2-.5.2-.2 0-.4-.1-.6-.3-.3-.3-.5-.6-.7-1-.2-.4-.4-.8-.6-1.3-1.6 1.9-3.6 2.8-6 2.8-1.7 0-3.1-.5-4.1-1.5s-1.5-2.3-1.5-3.9c0-1.7.6-3.1 1.9-4.2 1.3-1 3-1.6 5.1-1.6.7 0 1.4.1 2.2.2.8.1 1.6.3 2.4.5v-1.5c0-1.5-.3-2.6-1-3.3-.6-.7-1.7-1-3.3-1-.7 0-1.4.1-2.2.3-.8.2-1.5.4-2.2.8-.3.2-.6.3-.7.3-.2 0-.3-.2-.3-.5V9.8c0-.3 0-.5.1-.6.1-.1.2-.3.5-.4.7-.4 1.6-.7 2.5-1 1-.3 2-.4 3-.4 2.3 0 4 .5 5.1 1.6 1.1 1.1 1.6 2.7 1.6 4.9v6.4l.1.3zm-8.3 3.1c.7 0 1.4-.1 2.1-.4.8-.3 1.4-.7 2-1.3.3-.4.6-.8.7-1.3.1-.5.2-1.1.2-1.8v-.9c-.6-.2-1.2-.3-1.9-.4-.7-.1-1.3-.1-2-.1-1.4 0-2.4.3-3.1.8-.7.6-1 1.3-1 2.3 0 .9.2 1.6.7 2.1.5.6 1.2.9 2.1.9l.2.1zm16.4 2.2c-.3 0-.4 0-.6-.1-.1-.1-.3-.3-.4-.6L21.4 12c-.1-.3-.2-.5-.2-.7 0-.3.1-.4.4-.4h2c.3 0 .5 0 .6.1.1.1.3.3.4.6l3.5 13.8L31.5 12c.1-.3.2-.5.4-.6.1-.1.4-.2.6-.2h1.6c.3 0 .5.1.6.2.1.1.3.3.4.6l3.5 14L42.2 12c.1-.3.2-.5.4-.6.1-.1.4-.2.6-.2h1.9c.3 0 .4.1.4.4 0 .1 0 .2-.1.3 0 .1-.1.3-.2.5l-4.8 14.2c-.1.3-.2.5-.4.6-.1.1-.4.2-.6.2h-1.7c-.3 0-.5-.1-.6-.2-.1-.1-.3-.3-.4-.6L34 13.5l-3.5 13.1c-.1.3-.2.5-.4.6-.1.1-.4.2-.6.2h-1.7l-.8.1zM52.7 27c-1.1 0-2.1-.1-3.2-.4-1-.3-1.9-.6-2.4-1-.3-.2-.5-.4-.6-.6 0-.1-.1-.3-.1-.4v-1.1c0-.4.1-.5.4-.5.1 0 .2 0 .3.1.1.1.3.1.5.2.7.3 1.4.6 2.2.7.8.2 1.6.3 2.4.3 1.3 0 2.2-.2 2.9-.7.7-.5 1-1.1 1-1.9 0-.6-.2-1-.5-1.4-.4-.4-1-.7-1.9-1l-2.8-.9c-1.4-.4-2.4-1.1-3.1-2-.7-.8-1-1.8-1-2.8 0-.8.2-1.5.5-2.2.4-.6.8-1.2 1.4-1.6.6-.5 1.3-.8 2.1-1 .8-.2 1.7-.4 2.6-.4.5 0 .9 0 1.4.1.5.1.9.2 1.4.3.4.1.8.3 1.2.4.4.2.6.3.8.5.3.2.4.3.5.5.1.2.1.4.1.7v1c0 .4-.1.5-.4.5-.1 0-.4-.1-.6-.3-1-.5-2.1-.7-3.3-.7-1.1 0-2 .2-2.7.6-.6.4-1 1-1 1.8 0 .6.2 1 .6 1.4.4.4 1.1.7 2 1.1l2.7.9c1.4.4 2.4 1.1 3 1.9.6.8 1 1.7 1 2.7 0 .8-.2 1.6-.5 2.3-.4.7-.8 1.3-1.5 1.7-.6.5-1.4.8-2.2 1.1-.9.3-1.9.4-3 .4v.1z" />
      <path d="M57.4 33.5c-5 3.7-12.3 5.7-18.6 5.7-8.8 0-16.7-3.2-22.7-8.6-.5-.4-.1-1 .5-.7 6.5 3.8 14.5 6 22.7 6 5.6 0 11.7-1.2 17.3-3.5.9-.4 1.6.6.8 1.1z" />
      <path d="M59.3 31.4c-.7-.8-4.3-.4-6-.2-.5.1-.6-.4-.1-.7 2.9-2 7.7-1.5 8.2-.8.6.8-.2 6-2.9 8.5-.4.4-.8.2-.6-.3.6-1.5 2-4.7 1.4-6.5z" />
    </svg>
  );
}

function XaiLogo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size * 1.2} height={size} viewBox="0 0 100 60" fill="currentColor">
      <text x="0" y="45" fontFamily="Inter, system-ui, sans-serif" fontSize="50" fontWeight="700" letterSpacing="-2">xAI</text>
    </svg>
  );
}

function TogetherAiLogo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size * 3.2} height={size} viewBox="0 0 200 50" fill="currentColor">
      <text x="0" y="38" fontFamily="Inter, system-ui, sans-serif" fontSize="36" fontWeight="600" letterSpacing="1">together.ai</text>
    </svg>
  );
}

/* University logos as SVG images */

const companies: { name: string; icon: IconType | React.FC<{ size?: number }> }[] = [
  { name: "OpenAI", icon: SiOpenai },
  { name: "Microsoft", icon: MicrosoftLogo },
  { name: "Apple", icon: SiApple },
  { name: "Databricks", icon: SiDatabricks },
  { name: "AWS", icon: AwsLogo },
  { name: "TikTok", icon: SiTiktok },
  { name: "SAP", icon: SiSap },
  { name: "Anthropic", icon: SiAnthropic },
  { name: "xAI", icon: XaiLogo },
  { name: "NVIDIA", icon: SiNvidia },
  { name: "Together AI", icon: TogetherAiLogo },
];

const universities = [
  { name: "Stanford", src: "/logos/stanford.svg", w: 36 },
  { name: "MIT", src: "/logos/mit.svg", w: 48 },
  { name: "UIUC", src: "/logos/uiuc.svg", w: 28 },
  { name: "CMU", src: "/logos/cmu.svg", w: 36 },
  { name: "Caltech", src: "/logos/caltech.svg", w: 36 },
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
        <div className="text-2xl md:text-3xl font-light leading-relaxed text-white/90 space-y-4">
          <p>We trade anything that makes money.</p>
          <p>Systematic strategies, global markets, cutting-edge technology.</p>
          <p className="font-semibold text-white">If there&apos;s alpha, we capture it.</p>
        </div>
      </motion.div>

      <motion.div
        className="mt-24 text-center"
        {...fadeInUp}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <p className="text-sm tracking-[0.3em] uppercase text-white/40 mb-12">
          Our people come from
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-8 max-w-5xl">
          {companies.map(({ name, icon: Icon }) => (
            <div
              key={name}
              className="text-white/25 hover:text-white/60 transition-colors duration-300"
              title={name}
            >
              <Icon size={28} />
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="mt-14 text-center"
        {...fadeInUp}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-6">
          {universities.map(({ name, src, w }) => (
            <div
              key={name}
              className="opacity-25 hover:opacity-60 transition-opacity duration-300"
              title={name}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={name} width={w} height={36} />
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
