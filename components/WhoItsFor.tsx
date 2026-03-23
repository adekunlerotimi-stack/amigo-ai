"use client";

import { useReveal } from "./useReveal";

export default function WhoItsFor() {
  const { ref } = useReveal();

  return (
    <section className="py-24 bg-cream-100" ref={ref as React.RefObject<HTMLElement>}>
      <div className="max-w-5xl mx-auto px-5">
        <div className="reveal mb-14">
          <span className="text-ember text-xs font-bold tracking-widest uppercase block mb-4">
            Who It's For
          </span>
          <h2 className="font-display font-semibold text-ink text-4xl md:text-5xl leading-tight">
            This is a selective beta.
            <br />
            <span className="italic text-ember">Not for everyone.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Right fit */}
          <div className="reveal bg-growth-pale border border-growth-light/20 rounded-2xl p-7">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-full bg-growth-light flex items-center justify-center text-white font-bold text-sm">
                ✓
              </div>
              <p className="font-semibold text-growth font-display text-xl">
                This is for you if...
              </p>
            </div>
            <ul className="space-y-3.5">
              {[
                "You're a Shopify brand with existing monthly sales",
                "You want to scale but aren't sure what's actually holding you back",
                "You have store data but aren't using it to make decisions",
                "You want real diagnosis — not vague strategy",
                "You're ready to act on a clear, prioritized plan",
                "You want hands-on support, not another tool to manage",
                "You're comfortable sharing store data for analysis",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-growth-light/20 text-growth font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                    ✓
                  </span>
                  <span className="text-ink-muted text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Not right fit */}
          <div className="reveal bg-cream-200/60 border border-ink-DEFAULT/8 rounded-2xl p-7">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-full bg-ink-muted/20 flex items-center justify-center text-ink-muted font-bold text-sm">
                ✗
              </div>
              <p className="font-semibold text-ink-muted font-display text-xl">
                This is NOT for you if...
              </p>
            </div>
            <ul className="space-y-3.5">
              {[
                "Your store hasn't launched or has minimal sales yet",
                "You want generic marketing tips or a static checklist",
                "You're not ready to act on the recommendations",
                "You're not open to sharing your store data for analysis",
                "You're looking for a long-term agency retainer",
                "You want a dashboard you can review monthly",
                "You expect results without any commitment from your side",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-ink/8 text-ink-muted text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">
                    ✗
                  </span>
                  <span className="text-ink-light text-sm line-through decoration-ink-light/40">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Qualifier CTA */}
        <div className="reveal mt-8 text-center">
          <p className="text-ink-muted text-sm mb-4">
            Sound like a fit? There are only 2 spots left.
          </p>
          <a
            href="#apply"
            className="inline-flex items-center gap-2 bg-ink text-cream-50 font-bold text-sm px-6 py-3.5 rounded-xl hover:bg-ember transition-colors duration-200"
          >
            See If My Brand Qualifies →
          </a>
        </div>
      </div>
    </section>
  );
}
