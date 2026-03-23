"use client";

import { useState } from "react";
import { useReveal } from "./useReveal";

const faqs = [
  {
    q: "Is this really completely free?",
    a: "The AI growth audit, bottleneck diagnosis, and personalized roadmap are fully free. A one-time $299 fee covers 30 days of hands-on Meta + TikTok ads management and AI-generated product creatives — the execution side. This fee only applies if you move forward beyond the audit stage, which you're never obligated to do.",
  },
  {
    q: "Who is this beta for?",
    a: "Shopify brands that are already making sales and want to scale — but aren't sure what's actually holding them back. You should have at least 90 days of sales history, be willing to share store data for analysis, and be ready to act on the recommendations. If you're pre-launch or looking for generic tips, this isn't the right fit.",
  },
  {
    q: "What do you need from me to get started?",
    a: "After you're accepted, you'll securely connect your Shopify store so our AI can access your last 90 days of sales data. This is read-only access — we don't touch orders, products, or settings. The onboarding takes about 5 minutes.",
  },
  {
    q: "Do I need to be running ads already?",
    a: "No. Many brands in this beta aren't running ads yet, or are running minimal spend. Part of what we do is build the ad strategy from scratch based on your audit findings. You don't need existing campaigns — just the willingness to start.",
  },
  {
    q: "What happens after I apply?",
    a: "We review your application personally within 24 hours. If you're a fit, we'll send you a short onboarding link to connect your Shopify store. Once connected, your audit and growth playbook are delivered within 48 hours. From there, we kick off 30 days of ads management.",
  },
  {
    q: "Why are you only accepting 5 brands?",
    a: "This beta is hands-on and personalized. Every brand gets direct attention from our team — real diagnosis, tailored strategy, and active ads management. That level of involvement is only possible with a very small group. Once 5 spots are filled, applications close. No waitlist.",
  },
  {
    q: "What kind of Shopify stores are the best fit?",
    a: "Stores with at least 3–6 months of sales history, a product that has already proven some market demand, and a founder who wants to be honest about what's not working. We've found this works best for DTC brands in categories like beauty, apparel, home goods, wellness, and consumer products — though we're open to strong brands in other categories too.",
  },
  {
    q: "What if I don't like the roadmap or the ads results?",
    a: "The audit and roadmap are free — there's zero risk in getting that delivered. On the execution side, we're genuinely invested in making the ads work because this is our beta and your results are our proof of concept. We work closely with every brand. If something isn't working, we iterate — that's the whole point of a beta.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const { ref } = useReveal();

  return (
    <section className="py-24 bg-cream-50" ref={ref as React.RefObject<HTMLElement>}>
      <div className="max-w-3xl mx-auto px-5">
        <div className="reveal mb-14 text-center">
          <span className="text-ember text-xs font-bold tracking-widest uppercase block mb-4">
            FAQ
          </span>
          <h2 className="font-display font-semibold text-ink text-4xl md:text-5xl leading-tight">
            Straight answers to
            <br />
            <span className="italic text-ember">real questions.</span>
          </h2>
        </div>

        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="reveal bg-white border border-ink-DEFAULT/8 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-start gap-4 p-6 text-left hover:bg-cream-100/50 transition-colors duration-200"
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5 transition-all duration-200 ${
                    open === i
                      ? "bg-ember text-white rotate-180"
                      : "bg-ink/8 text-ink-muted"
                  }`}
                >
                  {open === i ? "−" : "+"}
                </span>
                <span className="font-semibold text-ink text-sm md:text-base">
                  {faq.q}
                </span>
              </button>

              {open === i && (
                <div className="px-6 pb-6 pl-16">
                  <p className="text-ink-muted text-sm leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="reveal mt-10 text-center">
          <p className="text-ink-muted text-sm mb-2">Still have a question?</p>
          <a
            href="mailto:hi@adekunlerotimi.com"
            className="text-ember font-semibold text-sm hover:underline"
          >
            Email us at hi@adekunlerotimi.com →
          </a>
        </div>
      </div>
    </section>
  );
}
