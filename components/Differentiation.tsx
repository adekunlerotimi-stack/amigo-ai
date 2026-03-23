"use client";

import { useReveal } from "./useReveal";

const comparisons = [
  {
    them: "Traditional Agency",
    their: "Pitches a generic strategy before looking at your data",
    ours: "Starts with your real Shopify data — diagnosis first, always",
  },
  {
    them: "Generic Audit",
    their:
      '"Improve your checkout" — broad advice with no store-specific context',
    ours: "Pinpoints exact bottlenecks from your actual 90-day sales patterns",
  },
  {
    them: "Dashboard Tool",
    their: "More charts, more data, but no direction on what to actually do",
    ours: "Turns data into a prioritized playbook with clear next actions",
  },
  {
    them: "Growth Consultant",
    their: "Strategy sessions with no accountability for execution",
    ours: "Delivers the roadmap AND manages your ads for 30 days",
  },
];

export default function Differentiation() {
  const { ref } = useReveal();

  return (
    <section className="py-24 bg-ink relative overflow-hidden" ref={ref as React.RefObject<HTMLElement>}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-ember/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="max-w-5xl mx-auto px-5 relative">
        {/* Header */}
        <div className="reveal mb-16">
          <span className="text-ember text-xs font-bold tracking-widest uppercase block mb-4">
            Why This Is Different
          </span>
          <h2 className="font-display font-semibold text-cream-50 text-4xl md:text-5xl leading-tight mb-4">
            Not an agency.
            <br />
            Not a dashboard.
            <br />
            <span className="italic text-ember">Something sharper.</span>
          </h2>
          <p className="text-cream-200/60 text-lg max-w-xl">
            Most solutions give you either data or strategy. We start with your
            data, build a tailored strategy, then help you execute it.
          </p>
        </div>

        {/* Comparison table */}
        <div className="reveal overflow-hidden rounded-2xl border border-white/8">
          {/* Header row */}
          <div className="grid grid-cols-3 gap-0 bg-ink-soft">
            <div className="p-4 text-cream-200/40 text-xs font-bold uppercase tracking-widest">
              vs.
            </div>
            <div className="p-4 text-cream-200/40 text-xs font-bold uppercase tracking-widest border-l border-white/6">
              What they do
            </div>
            <div className="p-4 text-ember text-xs font-bold uppercase tracking-widest border-l border-white/6 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-ember rounded-full"></span>
              AMIGO AI
            </div>
          </div>

          {/* Rows */}
          {comparisons.map((row, i) => (
            <div
              key={row.them}
              className={`grid grid-cols-3 gap-0 border-t border-white/6 hover:bg-white/2 transition-colors duration-200 ${
                i === comparisons.length - 1 ? "" : ""
              }`}
            >
              <div className="p-5">
                <p className="text-cream-200/60 text-sm font-semibold">
                  {row.them}
                </p>
              </div>
              <div className="p-5 border-l border-white/6">
                <p className="text-cream-200/40 text-sm leading-snug">
                  <span className="text-red-400/60 mr-2">✗</span>
                  {row.their}
                </p>
              </div>
              <div className="p-5 border-l border-white/6 bg-ember/3">
                <p className="text-cream-50 text-sm leading-snug">
                  <span className="text-growth-light mr-2">✓</span>
                  {row.ours}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* The core differentiator */}
        <div className="reveal mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              label: "Data-First",
              desc: "Every diagnosis starts with your real store data. No guesswork. No templates.",
            },
            {
              label: "Tailored Roadmap",
              desc: "The playbook is built for your store's specific gaps, stage, and goals.",
            },
            {
              label: "Hands-On Execution",
              desc: "We don't just tell you what to do — we manage your ads and creatives.",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="bg-white/4 border border-white/8 rounded-xl p-5"
            >
              <p className="text-ember text-xs font-bold tracking-widest uppercase mb-2">
                {item.label}
              </p>
              <p className="text-cream-200/60 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
