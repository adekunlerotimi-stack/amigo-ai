"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setTimeout(() => {
      el.querySelectorAll(".hero-reveal").forEach((item, i) => {
        setTimeout(() => {
          (item as HTMLElement).style.opacity = "1";
          (item as HTMLElement).style.transform = "translateY(0)";
        }, i * 120);
      });
    }, 100);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-24 pb-20 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-ember/4 rounded-full blur-3xl translate-x-1/3 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-growth-light/5 rounded-full blur-3xl -translate-x-1/4 translate-y-1/4" />
        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #0e0d0b 1px, transparent 1px), linear-gradient(to bottom, #0e0d0b 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="max-w-5xl mx-auto px-5 relative" ref={ref}>
        {/* Top label */}
        <div
          className="hero-reveal inline-flex items-center gap-2 mb-8"
          style={{
            opacity: 0,
            transform: "translateY(20px)",
            transition: "all 0.6s ease",
          }}
        >
          <span className="bg-ember/10 border border-ember/20 text-ember text-xs font-bold tracking-widest uppercase px-3 py-1.5 rounded-full">
            Limited Beta · 5 Brands Only
          </span>
          <span className="text-ink-muted text-xs font-medium">
            Applications close when spots fill
          </span>
        </div>

        {/* Headline */}
        <h1
          className="hero-reveal font-display font-semibold text-ink leading-[1.05] mb-6"
          style={{
            opacity: 0,
            transform: "translateY(20px)",
            transition: "all 0.6s ease",
            fontSize: "clamp(2.8rem, 6vw, 5.2rem)",
          }}
        >
          Your Shopify Store Has
          <br />
          <span className="italic text-ember">Bottlenecks.</span>
          <br />
          We'll Show You
          <br />
          <span className="relative">
            Exactly Where.
            <svg
              className="absolute -bottom-2 left-0 w-full hidden md:block"
              height="6"
              viewBox="0 0 400 6"
              fill="none"
            >
              <path
                d="M0 3 Q100 0 200 3 Q300 6 400 3"
                stroke="#e85d04"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        {/* Subheadline */}
        <p
          className="hero-reveal text-ink-muted text-lg md:text-xl leading-relaxed max-w-2xl mb-10"
          style={{
            opacity: 0,
            transform: "translateY(20px)",
            transition: "all 0.6s ease",
          }}
        >
          We analyze your last 90 days of Shopify sales data, diagnose what's
          slowing growth, build a personalized roadmap — then manage your
          Meta&nbsp;+&nbsp;TikTok ads for 30 days.{" "}
          <span className="text-ink font-semibold">
            Free for 5 beta brands.
          </span>
        </p>

        {/* CTA row */}
        <div
          className="hero-reveal flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-12"
          style={{
            opacity: 0,
            transform: "translateY(20px)",
            transition: "all 0.6s ease",
          }}
        >
          <a
            href="#apply"
            className="group inline-flex items-center gap-3 bg-ember text-white font-bold text-base px-7 py-4 rounded-xl hover:bg-ember-dark transition-all duration-200 shadow-lg shadow-ember/20 hover:shadow-ember/30 hover:-translate-y-0.5"
          >
            Apply for a Beta Spot
            <span className="group-hover:translate-x-1 transition-transform duration-200 text-lg">
              →
            </span>
          </a>
          <div className="flex items-center gap-2 text-sm text-ink-muted">
            <div className="flex -space-x-1">
              {["#16a34a", "#0f4c35", "#e85d04"].map((c, i) => (
                <div
                  key={i}
                  className="w-7 h-7 rounded-full border-2 border-cream-100 flex items-center justify-center text-white text-xs font-bold"
                  style={{ backgroundColor: c }}
                >
                  {["J", "M", "K"][i]}
                </div>
              ))}
            </div>
            <span>
              3 brands already in — <strong>2 spots left</strong>
            </span>
          </div>
        </div>

        {/* Proof bullets */}
        <div
          className="hero-reveal grid grid-cols-1 sm:grid-cols-3 gap-3"
          style={{
            opacity: 0,
            transform: "translateY(20px)",
            transition: "all 0.6s ease",
          }}
        >
          {[
            { label: "AI-Powered Audit", desc: "90 days of real store data" },
            {
              label: "Custom Growth Roadmap",
              desc: "Tailored to your goals",
            },
            { label: "30-Day Ads Management", desc: "Meta + TikTok included" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-start gap-3 bg-white/60 border border-ink-DEFAULT/6 rounded-xl p-4 backdrop-blur-sm"
            >
              <span className="w-5 h-5 rounded-full bg-growth-pale border border-growth-light/30 flex items-center justify-center text-growth-light text-xs flex-shrink-0 mt-0.5">
                ✓
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">{item.label}</p>
                <p className="text-xs text-ink-muted mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-30">
        <div className="w-5 h-8 border border-ink-muted rounded-full flex justify-center pt-1.5">
          <div className="w-1 h-2 bg-ink-muted rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
