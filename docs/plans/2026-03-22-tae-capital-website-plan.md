# TAE Capital Website Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a Jane Street-inspired dark-themed website for TAE Capital with hero, about, strategies, technology, and footer sections.

**Architecture:** Single-page Next.js 14 app with Tailwind CSS for styling and Framer Motion for scroll animations. Static export, no backend. All content hardcoded.

**Tech Stack:** Next.js 14 (App Router), Tailwind CSS, Framer Motion, TypeScript

---

### Task 1: Project Scaffold

**Files:**
- Create: `package.json`, `next.config.js`, `tailwind.config.ts`, `tsconfig.json`, `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `public/logo.png`

**Step 1: Initialize Next.js project**

Run: `npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*" --use-npm`

**Step 2: Install Framer Motion**

Run: `npm install framer-motion`

**Step 3: Copy logo to public directory**

Run: `cp Gemini_Generated_Image_spbqcaspbqcaspbq.png public/logo.png`

**Step 4: Set up global styles and dark theme**

Edit `app/globals.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --background: #0a0a0a;
  --foreground: #ededed;
  --accent: #ffffff;
  --muted: #888888;
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
}

html {
  scroll-behavior: smooth;
}

::selection {
  background: rgba(255, 255, 255, 0.15);
}
```

**Step 5: Set up layout.tsx with Inter font**

Edit `app/layout.tsx`:

```tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TAE Capital",
  description: "Quantitative Trading. Systematic Alpha.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
```

**Step 6: Create minimal page.tsx placeholder**

Edit `app/page.tsx`:

```tsx
export default function Home() {
  return (
    <main>
      <h1>TAE Capital</h1>
    </main>
  );
}
```

**Step 7: Verify dev server starts**

Run: `npm run dev`
Expected: Server starts at localhost:3000, shows "TAE Capital"

**Step 8: Commit**

```bash
git init && git add -A && git commit -m "chore: scaffold Next.js project with Tailwind and Framer Motion"
```

---

### Task 2: Hero Section

**Files:**
- Create: `app/components/Hero.tsx`
- Create: `app/components/ParticleBackground.tsx`
- Modify: `app/page.tsx`

**Step 1: Create ParticleBackground component**

Create `app/components/ParticleBackground.tsx`:

```tsx
"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
}

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let particles: Particle[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const initParticles = () => {
      particles = [];
      const count = Math.floor((canvas.width * canvas.height) / 15000);
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 1.5 + 0.5,
        });
      }
    };

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 255, 255, 0.15)";
        ctx.fill();

        // Draw connections
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[j].x - p.x;
          const dy = particles[j].y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.06 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      animationId = requestAnimationFrame(drawParticles);
    };

    resize();
    initParticles();
    drawParticles();
    window.addEventListener("resize", () => {
      resize();
      initParticles();
    });

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-0"
      style={{ pointerEvents: "none" }}
    />
  );
}
```

**Step 2: Create Hero component**

Create `app/components/Hero.tsx`:

```tsx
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
        <Image
          src="/logo.png"
          alt="TAE Capital"
          width={280}
          height={140}
          priority
          className="invert"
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

      {/* Scroll indicator */}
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
```

**Step 3: Wire Hero into page.tsx**

Edit `app/page.tsx`:

```tsx
import Hero from "./components/Hero";

export default function Home() {
  return (
    <main>
      <Hero />
    </main>
  );
}
```

**Step 4: Verify hero section renders**

Run: `npm run dev`
Expected: Full-screen dark hero with logo, tagline, animated particles, scroll indicator

**Step 5: Commit**

```bash
git add -A && git commit -m "feat: add hero section with particle background and animations"
```

---

### Task 3: About Section with Affiliation Logos

**Files:**
- Create: `app/components/About.tsx`
- Modify: `app/page.tsx`

**Step 1: Create About component**

Create `app/components/About.tsx`:

```tsx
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
```

**Step 2: Add About to page.tsx**

Edit `app/page.tsx` to import and add `<About />` after `<Hero />`.

**Step 3: Verify about section renders**

Run: `npm run dev`
Expected: About section with philosophy text and two rows of affiliations

**Step 4: Commit**

```bash
git add -A && git commit -m "feat: add about section with team affiliations"
```

---

### Task 4: Strategies Section

**Files:**
- Create: `app/components/Strategies.tsx`
- Modify: `app/page.tsx`

**Step 1: Create Strategies component**

Create `app/components/Strategies.tsx`:

```tsx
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
```

**Step 2: Add Strategies to page.tsx**

Edit `app/page.tsx` to import and add `<Strategies />` after `<About />`.

**Step 3: Verify strategies section renders**

Run: `npm run dev`
Expected: 2x2 grid of strategy cards with hover effects

**Step 4: Commit**

```bash
git add -A && git commit -m "feat: add strategies section with four trading divisions"
```

---

### Task 5: Technology Section

**Files:**
- Create: `app/components/Technology.tsx`
- Modify: `app/page.tsx`

**Step 1: Create Technology component**

Create `app/components/Technology.tsx`:

```tsx
"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function AnimatedNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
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
```

**Step 2: Add Technology to page.tsx**

Edit `app/page.tsx` to import and add `<Technology />` after `<Strategies />`.

**Step 3: Verify technology section renders**

Run: `npm run dev`
Expected: Stats with animated counting numbers

**Step 4: Commit**

```bash
git add -A && git commit -m "feat: add technology section with animated stats"
```

---

### Task 6: Footer Section

**Files:**
- Create: `app/components/Footer.tsx`
- Modify: `app/page.tsx`

**Step 1: Create Footer component**

Create `app/components/Footer.tsx`:

```tsx
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-12 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <Image
          src="/logo.png"
          alt="TAE Capital"
          width={100}
          height={50}
          className="invert opacity-40"
        />
        <div className="flex items-center gap-8 text-xs text-white/30">
          <a href="mailto:contact@taecapital.com" className="hover:text-white/60 transition-colors">
            Contact
          </a>
          <span>&copy; {new Date().getFullYear()} TAE Capital. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
```

**Step 2: Add Footer to page.tsx**

Final `app/page.tsx`:

```tsx
import Hero from "./components/Hero";
import About from "./components/About";
import Strategies from "./components/Strategies";
import Technology from "./components/Technology";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Strategies />
      <Technology />
      <Footer />
    </main>
  );
}
```

**Step 3: Verify full page renders**

Run: `npm run dev`
Expected: Complete single-page site with all 5 sections

**Step 4: Commit**

```bash
git add -A && git commit -m "feat: add footer and wire up all sections"
```

---

### Task 7: Polish & Final Build

**Files:**
- Modify: `app/globals.css` (add section dividers if needed)
- Modify: `next.config.js` (configure static export)

**Step 1: Update next.config for static export**

Edit `next.config.js` (or `next.config.mjs`):

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
```

**Step 2: Run production build**

Run: `npm run build`
Expected: Build succeeds, static files in `out/` directory

**Step 3: Commit**

```bash
git add -A && git commit -m "chore: configure static export and finalize build"
```
