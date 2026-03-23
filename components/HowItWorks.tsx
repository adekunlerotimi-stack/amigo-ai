"use client";

import { useReveal } from "./useReveal";

const steps = [
  {
    num: "1",
    title: "Apply & Share Your Store Data",
    desc: "Fill out a short application. If accepted, you'll securely connect your Shopify store so our AI can access the last 90 days of sales data. No manual exports needed.",
    time: "5 minutes",
    icon: "🔗",
  },
  {
    num: "2",
    title: "AI Diagnoses Your Store",
    desc: "Our system reads your revenue patterns, product performance, customer behavior, and conversion data. It identifies what's blocking growth and where your biggest opportunities are hiding.",
    time: "Automated",
    icon: "🤖",
  },
  {
    num: "3",
    title: "You Receive Your Growth Playbook",
    desc: "You get a detailed, personalized growth roadmap — built from your data, shaped by your goals. Not a template. A real execution plan with prioritized actions.",
    time: "Within 48hrs",
    icon: "📋",
  },
  {
    num: "4",
    title: "We Execute — Ads, Creatives & Support",
    desc: "We take the wheel on your Meta and TikTok ads for 30 days. We handle strategy, setup, optimization, creative production, and performance tracking while you focus on the business.",
    time: "30 days",
    icon: "🚀",
  },
];

export default function HowItWorks() {
  const { ref } = useReveal();

  return (
    <section className="py-24 bg-cream-50 relative overflow-hidden" ref={ref as React.RefObject<HTMLElement>}>
      <div className="max-w-5xl mx-auto px-5">
        {/* Header */}
        <div className="reveal mb-16">
          <span className="text-ember text-xs font-bold tracking-widest uppercase block mb-4">
            How It Works
          </span>
          <h2 className="font-display font-semibold text-ink text-4xl md:text-5xl leading-tight mb-4">
            From data to growth direction
            <br />
            <span className="italic text-ember">in 4 clear steps.</span>
          </h2>
          <p className="text-ink-muted text-lg max-w-xl">
            No lengthy onboarding. No complicated setup. Apply, share your
            data, and we do the heavy lifting.
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-5">
          {steps.map((step, idx) => (
            <div
              key={step.num}
              className="reveal group relative bg-white border border-ink-DEFAULT/8 rounded-2xl p-6 md:p-8 hover:border-ember/20 hover:shadow-md transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row gap-6 items-start">
                {/* Step number + icon */}
                <div className="flex items-center gap-4 md:flex-col md:items-center md:gap-2 flex-shrink-0">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-xl bg-ink flex items-center justify-center text-cream-50 font-display font-bold text-xl group-hover:bg-ember transition-colors duration-300">
                      {step.num}
                    </div>
                    {idx < steps.length - 1 && (
                      <div className="hidden md:block absolute top-14 left-1/2 -translate-x-1/2 w-px h-8 bg-gradient-to-b from-ink/20 to-transparent" />
                    )}
                  </div>
                  <span className="text-2xl">{step.icon}</span>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-start gap-3 mb-3">
                    <h3 className="font-display font-semibold text-ink text-xl md:text-2xl">
                      {step.title}
                    </h3>
                    <span className="bg-growth-pale text-growth text-xs font-semibold px-2.5 py-1 rounded-full border border-growth-light/20 flex-shrink-0 mt-0.5">
                      {step.time}
                    </span>
                  </div>
                  <p className="text-ink-muted leading-relaxed">{step.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Timeline summary */}
        <div className="reveal mt-10 bg-ember/5 border border-ember/15 rounded-2xl p-6 flex flex-wrap gap-6 items-center justify-between">
          <div>
            <p className="text-sm font-bold text-ink mb-1">Total timeline</p>
            <p className="text-ink-muted text-sm">
              Apply → Roadmap delivered in 48hrs → 30 days of execution
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {["No long calls", "No homework", "No fluff"].map((t) => (
              <span
                key={t}
                className="text-xs font-semibold text-ember bg-ember/8 px-3 py-1.5 rounded-full border border-ember/15"
              >
                ✓ {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
