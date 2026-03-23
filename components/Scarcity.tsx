"use client";

import { useReveal } from "./useReveal";

export default function Scarcity() {
  const { ref } = useReveal();

  return (
    <section className="py-20 bg-cream-50 border-y border-ink-DEFAULT/6" ref={ref as React.RefObject<HTMLElement>}>
      <div className="max-w-5xl mx-auto px-5">
        <div className="reveal grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left: message */}
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase text-ember bg-ember/8 px-3 py-1.5 rounded-full border border-ember/20 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-ember spot-dot"></span>
              Beta is filling fast
            </span>
            <h2 className="font-display font-semibold text-ink text-4xl md:text-5xl leading-tight mb-5">
              We're only accepting{" "}
              <span className="text-ember italic">5 brands</span>{" "}
              into this beta.
            </h2>
            <p className="text-ink-muted leading-relaxed mb-6">
              This beta is hands-on, closely supported, and deeply
              personalized. Each brand gets direct attention from our team —
              not a scaled process. That's only possible with a very small
              group.
            </p>
            <p className="text-ink-muted leading-relaxed">
              When the 5 spots are filled, the application closes. No waitlist,
              no second round. This cohort is the beta.
            </p>
          </div>

          {/* Right: spot counter */}
          <div>
            <div className="bg-white border border-ink-DEFAULT/10 rounded-2xl p-7 shadow-sm">
              <p className="text-sm font-bold text-ink-muted uppercase tracking-widest mb-5">
                Beta Availability
              </p>

              <div className="space-y-3 mb-6">
                {[1, 2, 3, 4, 5].map((spot) => (
                  <div
                    key={spot}
                    className="flex items-center gap-4"
                  >
                    <div
                      className={`flex-1 h-10 rounded-xl flex items-center px-4 text-sm font-medium transition-all duration-300 ${
                        spot <= 3
                          ? "bg-ink text-cream-50 font-semibold"
                          : "bg-ember/8 border border-ember/20 text-ember font-bold"
                      }`}
                    >
                      {spot <= 3 ? (
                        <span className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-growth-light"></span>
                          Spot {spot} — Filled
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-ember spot-dot"></span>
                          Spot {spot} — Available
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-ember/8 rounded-xl p-4 mb-5">
                <p className="text-center font-display text-ink font-semibold text-lg">
                  <span className="text-ember font-bold text-2xl">2</span>{" "}
                  spots remaining
                </p>
              </div>

              <a
                href="#apply"
                className="w-full block text-center bg-ember text-white font-bold text-sm px-6 py-4 rounded-xl hover:bg-ember-dark transition-colors duration-200 shadow-lg shadow-ember/20"
              >
                Claim a Beta Spot Before They're Gone →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
