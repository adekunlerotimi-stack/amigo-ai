"use client";

import { useReveal } from "./useReveal";

export default function Problem() {
  const { ref } = useReveal();

  return (
    <section className="py-24 bg-ink relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 w-[800px] h-[400px] -translate-x-1/2 -translate-y-1/2 bg-ember/6 rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto px-5 relative">
        {/* Label */}
        <div className="reveal mb-10">
          <span className="text-ember text-xs font-bold tracking-widest uppercase">
            The Problem
          </span>
        </div>

        {/* Main headline */}
        <h2 className="reveal font-display font-semibold text-cream-50 leading-tight mb-6 text-4xl md:text-5xl lg:text-6xl">
          Most Shopify brands are
          <br />
          <span className="italic">flying blind</span> — and don't
          <br />
          know it yet.
        </h2>

        <p className="reveal text-cream-200/60 text-lg md:text-xl leading-relaxed max-w-2xl mb-16">
          Your store is generating data every single day. Purchase patterns,
          drop-off points, top products, revenue leaks — it's all there. But
          without the right system to read it, that data just sits there while
          growth stalls.
        </p>

        {/* Pain points grid */}
        <div className="reveal grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
          {[
            {
              icon: "🎯",
              title: "Agencies start with guesses",
              desc: "Most agencies pitch their playbook before they've seen a single line of your data. You get generic tactics dressed up as strategy.",
            },
            {
              icon: "📊",
              title: "Dashboards without direction",
              desc: "Tools give you more charts to stare at. But charts don't tell you what to do. You end up drowning in data, starving for clarity.",
            },
            {
              icon: "📋",
              title: "Generic audits go nowhere",
              desc: "\"Improve your product pages.\" \"Test your checkout.\" Broad recommendations with no context for your store, your data, or your goals.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-ink-soft/80 border border-white/6 rounded-2xl p-6 hover:border-ember/20 transition-colors duration-300"
            >
              <div className="text-2xl mb-4">{item.icon}</div>
              <h3 className="text-cream-50 font-semibold text-base mb-2">
                {item.title}
              </h3>
              <p className="text-cream-200/50 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* The shift */}
        <div className="reveal border border-ember/20 bg-ember/5 rounded-2xl p-8 md:p-10">
          <p className="text-cream-200/60 text-sm font-semibold tracking-widest uppercase mb-4">
            There's a better way
          </p>
          <p className="font-display text-cream-50 text-2xl md:text-3xl leading-relaxed">
            "Start with the data your store already has. Use it to diagnose
            exactly what's blocking growth. Then build a roadmap that's
            specific to your store, your numbers, and your goals."
          </p>
        </div>
      </div>
    </section>
  );
}
