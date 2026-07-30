"use client";

import Image from "next/image";
import { ArrowDown, Download } from "lucide-react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import ThreeScene from "./ThreeScene";

const stats = [["97.67%", "Model accuracy", "Earthquake Precursor Classifier"], ["1,000+", "Sources scraped", "Book Crawler"], ["40K+", "Words of technical documentation", "GitHub documentation"], ["30%", "Faster emergency reporting", "Emergency Alert System"]];

export default function Hero() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const glowX = useSpring(x, { stiffness: 110, damping: 22, mass: 0.5 });
  const glowY = useSpring(y, { stiffness: 110, damping: 22, mass: 0.5 });
  const cardX = useSpring(x, { stiffness: 150, damping: 20, mass: 0.4 });
  const cardY = useSpring(y, { stiffness: 150, damping: 20, mass: 0.4 });

  function handleMove(event: React.MouseEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) / 22);
    y.set((event.clientY - rect.top - rect.height / 2) / 22);
  }

  function resetMotion() { x.set(0); y.set(0); }

  return <section id="top" onMouseMove={handleMove} onMouseLeave={resetMotion} className="hero-shell mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-[1.15fr_.85fr] lg:px-8">
    <motion.div aria-hidden="true" className="pointer-events-none absolute -left-24 top-24 h-64 w-64 rounded-full bg-accent/[.07] blur-3xl" style={{ x: glowX, y: glowY }} />
    <div aria-hidden="true" className="three-scene"><ThreeScene /></div>
    <motion.div className="relative z-10" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
      <p className="mb-5 text-sm font-medium tracking-wide text-accent">ASPIRING SOFTWARE ENGINEER</p>
      <h1 className="max-w-3xl text-5xl font-semibold tracking-[-.045em] text-white sm:text-6xl lg:text-7xl">Hussain S M<span className="text-accent">.</span></h1>
      <p className="mt-5 max-w-xl text-xl leading-relaxed text-zinc-200 sm:text-2xl">Building dependable full-stack and AI-powered software from idea to deployment.</p>
      <p className="mt-6 max-w-xl leading-7 text-zinc-400">Final-year B.Tech CSE student with hands-on experience across full-stack development, REST APIs, and applied machine learning. I enjoy turning complex requirements into clean, maintainable products.</p>
      <div className="mt-9 flex flex-wrap gap-4"><a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-[#0a0a0a] transition hover:bg-[#f08b65] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">View Projects <ArrowDown size={17} /></a><a href="/resume.pdf" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">Download Résumé <Download size={17} /></a></div>
    </motion.div>
    <motion.aside initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .12 }} className="hero-card relative z-10 rounded-2xl border border-white/10 bg-white/[.035] p-6 shadow-2xl shadow-black/30 backdrop-blur-sm sm:p-8" style={{ x: cardX, y: cardY }} aria-label="Portfolio highlights">
      <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-sm text-[#f5aa8b]"><span className="h-2 w-2 animate-pulse rounded-full bg-accent" />Available from July 2026</div>
      <div className="mb-7 flex items-center gap-4 border-b border-white/10 pb-6">
        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-white/20 shadow-lg shadow-black/30 sm:h-28 sm:w-28"><Image src="/hussain-portrait.png" alt="Portrait of Hussain S M" fill sizes="(max-width: 640px) 96px, 112px" className="object-cover" priority /></div>
        <div><p className="font-medium text-white">Hussain S M</p><p className="mt-1 text-sm text-zinc-400">CSE · Class of 2026</p></div>
      </div>
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10">{stats.map(([value, label, context]) => <div className="bg-[#111] p-4 sm:p-5" key={label}><p className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">{value}</p><p className="mt-2 text-sm leading-5 text-zinc-300">{label}</p><p className="mt-1 text-xs leading-4 text-zinc-500">{context}</p></div>)}</div>
    </motion.aside>
  </section>;
}
