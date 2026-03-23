"use client";

import { useState, useEffect } from "react";

export default function StickyMobileCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`sticky-cta transition-all duration-300 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-full"
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-bold text-ink truncate">
            2 beta spots remaining
          </p>
          <p className="text-xs text-ink-muted truncate">
            Free AI audit + 30-day ads management
          </p>
        </div>
        <a
          href="#apply"
          className="flex-shrink-0 bg-ember text-white font-bold text-sm px-5 py-3 rounded-xl hover:bg-ember-dark transition-colors duration-200 shadow-lg shadow-ember/20"
        >
          Apply Now →
        </a>
      </div>
    </div>
  );
}
