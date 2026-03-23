"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream-100/95 backdrop-blur-md border-b border-ink-DEFAULT/8 py-3 shadow-sm"
          : "py-5"
      }`}
    >
      <div className="max-w-5xl mx-auto px-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="inline-block w-6 h-6 rounded bg-ember text-white flex items-center justify-center text-xs font-bold leading-none">
            A
          </span>
          <span className="font-display text-lg font-semibold text-ink tracking-tight">
            AMIGO <span className="text-ember">AI</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <span className="flex items-center gap-1.5 text-xs font-semibold tracking-widest uppercase text-ember bg-ember/8 px-3 py-1.5 rounded-full border border-ember/20">
            <span className="w-1.5 h-1.5 rounded-full bg-ember spot-dot"></span>
            2 of 5 beta spots left
          </span>
        </div>

        <a
          href="#apply"
          className="inline-flex items-center gap-2 bg-ink text-cream-50 text-sm font-semibold px-4 py-2.5 rounded-lg hover:bg-ember transition-colors duration-200"
        >
          Apply Now
          <span className="text-xs opacity-70">→</span>
        </a>
      </div>
    </nav>
  );
}
