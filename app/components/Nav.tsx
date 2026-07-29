"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = ["About", "Projects", "Skills", "Experience", "Contact"];

export default function Nav() {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-50 border-b border-transparent bg-[#0a0a0a]/80 backdrop-blur-md">
    <nav aria-label="Main navigation" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 lg:px-8">
      <a href="#top" aria-label="Hussain S M home" className="font-semibold tracking-tight text-white">HS<span className="text-accent">.</span></a>
      <button onClick={() => setOpen(!open)} className="rounded-md p-2 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent md:hidden" aria-label="Toggle navigation" aria-expanded={open}>{open ? <X size={20} /> : <Menu size={20} />}</button>
      <div className="hidden items-center gap-7 md:flex">{links.map((link) => <a className="text-sm text-zinc-300 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent" href={`#${link.toLowerCase()}`} key={link}>{link}</a>)}</div>
    </nav>
    {open && <div className="border-t border-white/10 bg-[#0a0a0a] px-5 py-4 md:hidden">{links.map((link) => <a onClick={() => setOpen(false)} className="block py-2 text-sm text-zinc-300 hover:text-white" href={`#${link.toLowerCase()}`} key={link}>{link}</a>)}</div>}
  </header>;
}
