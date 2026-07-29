"use client";

import { ArrowDown, Download } from "lucide-react";
import { motion } from "framer-motion";

const stats = [["97.67%", "Model accuracy", "Earthquake Precursor Classifier"], ["1,000+", "Sources scraped", "Book Crawler"], ["40K+", "Words of technical documentation", "GitHub documentation"], ["30%", "Faster emergency reporting", "Emergency Alert System"]];

export default function Hero() {
  return <section id="top" className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-[1.15fr_.85fr] lg:px-8">
    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
      <p className="mb-5 text-sm font-medium tracking-wide text-accent">ASPIRING SOFTWARE ENGINEER</p>
      <h1 className="max-w-3xl text-5xl font-semibold tracking-[-.045em] text-white sm:text-6xl lg:text-7xl">Hussain S M<span className="text-accent">.</span></h1>
      <p className="mt-5 max-w-xl text-xl leading-relaxed text-zinc-200 sm:text-2xl">Building dependable full-stack and AI-powered software from idea to deployment.</p>
      <p className="mt-6 max-w-xl leading-7 text-zinc-400">Final-year B.Tech CSE student with hands-on experience across full-stack development, REST APIs, and applied machine learning. I enjoy turning complex requirements into clean, maintainable products.</p>
      <div className="mt-9 flex flex-wrap gap-4"><a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-[#0a0a0a] transition hover:bg-[#f08b65] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">View Projects <ArrowDown size={17} /></a><a href="/resume.pdf" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">Download Résumé <Download size={17} /></a></div>
    </motion.div>
    <motion.aside initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .12 }} className="rounded-2xl border border-white/10 bg-white/[.035] p-6 shadow-2xl shadow-black/30 backdrop-blur-sm sm:p-8" aria-label="Portfolio highlights">
      <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-sm text-[#f5aa8b]"><span className="h-2 w-2 animate-pulse rounded-full bg-accent" />Available from July 2026</div>
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10">{stats.map(([value, label, context]) => <div className="bg-[#111] p-4 sm:p-5" key={label}><p className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">{value}</p><p className="mt-2 text-sm leading-5 text-zinc-300">{label}</p><p className="mt-1 text-xs leading-4 text-zinc-500">{context}</p></div>)}</div>
    </motion.aside>
  </section>;
}
