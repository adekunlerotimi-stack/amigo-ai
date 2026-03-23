"use client";

import { useReveal } from "./useReveal";

export default function FinalCTA() {
  const { ref } = useReveal();

  return (
    <section className="py-24 bg-ink relative overflow-hidden" ref={ref as React.RefObject<HTMLElement>}>
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 w-[700px] h-[700px] -translate-x-1/2 -translate-y-1/2 bg-ember/8 rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #f8f5ef 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="max-w-3xl mx-auto px-5 text-center relative">
        <div className="reveal">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase text-ember bg-ember/10 px-3 py-1.5 rounded-full border border-ember/20 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-ember spot-dot"></span>
            2 spots remaining — closing soon
          </span>
        </div>

        <h2 className="reveal font-display font-semibold text-cream-50 leading-tight mb-6"
          style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}
        >
          Your store is already
          <br />
          generating the data.
          <br />
          <span className="italic text-ember">
            Let's finally use it.
          </span>
        </h2>

        <p className="reveal text-cream-200/60 text-lg leading-relaxed max-w-xl mx-auto mb-10">
          Get a free AI-powered audit of your last 90 days of Shopify data,
          a personalized growth roadmap, and 30 days of hands-on ads
          management. Free for 5 brands. 2 spots left.
        </p>

        {/* Value summary */}
        <div className="reveal grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          {[
            { label: "AI Growth Audit", icon: "🔍" },
            { label: "Growth Playbook", icon: "🗺️" },
            { label: "Ads Management", icon: "📣" },
            { label: "Ad Creatives", icon: "🎨" },
          ].map((item) => (
            <div
              key={item.label}
              className="bg-white/5 border border-white/8 rounded-xl p-3 text-center"
            >
              <div className="text-xl mb-1">{item.icon}</div>
              <p className="text-cream-200/60 text-xs font-medium">
                {item.label}
              </p>
              <p className="text-growth-light text-xs font-bold mt-0.5">
                Free
              </p>
            </div>
          ))}
        </div>

        <div className="reveal flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#apply"
            className="group inline-flex items-center gap-3 bg-ember text-white font-bold text-lg px-8 py-5 rounded-xl hover:bg-ember-dark transition-all duration-200 shadow-xl shadow-ember/30 hover:shadow-ember/40 hover:-translate-y-0.5"
          >
            Apply for a Beta Spot
            <span className="group-hover:translate-x-1 transition-transform duration-200">
              →
            </span>
          </a>
        </div>

        <p className="reveal text-cream-200/30 text-xs mt-6">
          No credit card. No commitment. Applications reviewed within 24 hours.
        </p>

        {/* Bottom rule */}
        <div className="reveal mt-16 pt-12 border-t border-white/6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="inline-block w-6 h-6 rounded bg-ember text-white flex items-center justify-center text-xs font-bold leading-none">
              A
            </span>
            <span className="font-display text-lg font-semibold text-cream-200/60 tracking-tight">
              AMIGO <span className="text-ember">AI</span>
            </span>
          </div>
          <p className="text-cream-200/30 text-xs">
            © {new Date().getFullYear()} AMIGO AI · Built for serious Shopify brands
          </p>
          <div className="flex items-center gap-4">
            <a
              href="mailto:hi@adekunlerotimi.com"
              className="text-cream-200/40 text-xs hover:text-ember transition-colors"
            >
              hi@adekunlerotimi.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
