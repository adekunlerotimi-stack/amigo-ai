"use client";

import { useReveal } from "./useReveal";

const offers = [
  {
    number: "01",
    icon: "🔍",
    title: "AI-Powered Shopify Growth Audit",
    badge: "Core Diagnosis",
    badgeColor: "bg-ember/10 text-ember border-ember/20",
    bullets: [
      "Deep analysis of your last 90 days of Shopify sales data",
      "Pinpoint your highest-impact bottlenecks",
      "Identify your strongest growth opportunities",
      "Uncover conversion leaks and revenue inefficiencies",
      "Surface actionable customer, product, and revenue insights",
    ],
    highlight:
      "Not a report. A precise diagnosis of what's actually happening in your store.",
  },
  {
    number: "02",
    icon: "🗺️",
    title: "Personalized Growth Playbook",
    badge: "Your Roadmap",
    badgeColor: "bg-growth-pale text-growth border-growth-light/20",
    bullets: [
      "A tailored roadmap built from your store data + goals",
      "Prioritized by impact — highest-leverage actions first",
      "Clear, step-by-step execution guidance",
      "Practical recommendations you can actually use",
      "Designed for your stage, not a template for everyone",
    ],
    highlight:
      "A roadmap built specifically for your numbers, your gaps, and your goals.",
  },
  {
    number: "03",
    icon: "📣",
    title: "Meta + TikTok Ads Management — 30 Days",
    badge: "Done-For-You",
    badgeColor: "bg-blue-50 text-blue-700 border-blue-100",
    bullets: [
      "Full ads management for an entire month",
      "Strategy, audience targeting, and campaign setup",
      "Ongoing optimization and performance testing",
      "Regular check-ins and performance updates",
      "Real execution, not a course or template",
    ],
    highlight:
      "We manage the ads while you focus on running your business.",
  },
  {
    number: "04",
    icon: "🎨",
    title: "High-Quality AI-Generated Product Creatives",
    badge: "Ad Assets",
    badgeColor: "bg-purple-50 text-purple-700 border-purple-100",
    bullets: [
      "AI-generated ad creatives for your products",
      "Optimized for social media ad formats",
      "Built to support performance and reduce testing cycles",
      "Fast turnaround to match your campaign timeline",
      "Creative assets that actually look polished",
    ],
    highlight:
      "Creative that works with your data-driven strategy — not against it.",
  },
];

export default function WhatYouGet() {
  const { ref } = useReveal();

  return (
    <section className="py-24 bg-cream-100" ref={ref as React.RefObject<HTMLElement>}>
      <div className="max-w-5xl mx-auto px-5">
        {/* Header */}
        <div className="reveal mb-16">
          <span className="text-ember text-xs font-bold tracking-widest uppercase block mb-4">
            What You Get
          </span>
          <h2 className="font-display font-semibold text-ink text-4xl md:text-5xl leading-tight mb-4">
            Four components.
            <br />
            <span className="italic text-ember">One complete system.</span>
          </h2>
          <p className="text-ink-muted text-lg max-w-xl">
            This isn't a report you read once. It's a full growth system —
            diagnosis, roadmap, and hands-on execution — free for beta brands.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {offers.map((offer) => (
            <div
              key={offer.number}
              className="reveal bg-white border border-ink-DEFAULT/8 rounded-2xl p-7 hover:shadow-lg hover:shadow-ink/5 hover:-translate-y-0.5 transition-all duration-300 group"
            >
              {/* Top row */}
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{offer.icon}</span>
                  <span className="text-ink/20 font-display text-4xl font-bold">
                    {offer.number}
                  </span>
                </div>
                <span
                  className={`text-xs font-bold tracking-wide uppercase px-2.5 py-1 rounded-full border ${offer.badgeColor}`}
                >
                  {offer.badge}
                </span>
              </div>

              <h3 className="font-display font-semibold text-ink text-xl md:text-2xl mb-4">
                {offer.title}
              </h3>

              <ul className="space-y-2 mb-5">
                {offer.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm">
                    <span className="w-4 h-4 rounded-full bg-growth-pale text-growth-light text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">
                      ✓
                    </span>
                    <span className="text-ink-muted">{b}</span>
                  </li>
                ))}
              </ul>

              <div className="border-t border-ink-DEFAULT/6 pt-4">
                <p className="text-xs font-semibold text-ink-muted italic">
                  {offer.highlight}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Value callout */}
        <div className="reveal mt-10 bg-ink rounded-2xl p-8 flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="flex-1">
            <p className="text-cream-50 font-display text-2xl font-semibold mb-2">
              All of this is free for beta users.
            </p>
            <p className="text-cream-200/60 text-sm">
              We're building this product and need real feedback from real
              stores. In exchange, you get everything above — zero cost. 5
              brands only. No exceptions.
            </p>
          </div>
          <a
            href="#apply"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-ember text-white font-bold text-sm px-6 py-3.5 rounded-xl hover:bg-ember-dark transition-colors duration-200 whitespace-nowrap"
          >
            Claim Your Spot →
          </a>
        </div>

        {/* Disclaimer */}
        <p className="reveal text-xs text-ink-light text-center mt-6 max-w-lg mx-auto leading-relaxed">
          * The audit, strategy, and roadmap are completely free. A $299
          service fee covers hands-on roadmap execution and 30 days of ads
          management. This fee is only due if you proceed past the audit stage.
        </p>
      </div>
    </section>
  );
}
