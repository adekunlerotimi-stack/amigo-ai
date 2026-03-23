"use client";

import { useState } from "react";
import { useReveal } from "./useReveal";

export default function ApplicationForm() {
  const { ref } = useReveal();
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    storeUrl: "",
    revenue: "",
    adSpend: "",
    channel: "",
    challenge: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("https://formspree.io/hi@adekunlerotimi.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...form,
          _subject: "New AMIGO AI Beta Application",
        }),
      });

      if (res.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputClass =
    "w-full bg-white border border-ink-DEFAULT/12 rounded-xl px-4 py-3.5 text-ink text-sm placeholder-ink-light focus:border-ember transition-all duration-200";
  const labelClass = "block text-xs font-bold uppercase tracking-widest text-ink-muted mb-2";

  return (
    <section id="apply" className="py-24 bg-cream-100" ref={ref as React.RefObject<HTMLElement>}>
      <div className="max-w-5xl mx-auto px-5">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Left info column */}
          <div className="lg:col-span-2">
            <div className="reveal sticky top-28">
              <span className="text-ember text-xs font-bold tracking-widest uppercase block mb-4">
                Apply Now
              </span>
              <h2 className="font-display font-semibold text-ink text-3xl md:text-4xl leading-tight mb-5">
                Apply for a{" "}
                <span className="italic text-ember">free beta spot.</span>
              </h2>
              <p className="text-ink-muted text-sm leading-relaxed mb-8">
                Fill out the short application below. We review every submission
                personally and reach out within 24 hours if you're a fit.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  {
                    title: "What happens next",
                    desc: "We review your application within 24 hours.",
                  },
                  {
                    title: "If accepted",
                    desc: "You'll get a link to securely connect your Shopify store.",
                  },
                  {
                    title: "Then",
                    desc: "Your audit and roadmap are delivered within 48 hours of connecting.",
                  },
                ].map((item, i) => (
                  <div key={item.title} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-ink text-cream-50 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                      {i + 1}
                    </div>
                    <div>
                      <p className="text-ink font-semibold text-sm">{item.title}</p>
                      <p className="text-ink-muted text-xs mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Urgency note */}
              <div className="bg-ember/8 border border-ember/15 rounded-xl p-4">
                <p className="text-ember text-xs font-bold uppercase tracking-widest mb-1 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-ember rounded-full spot-dot"></span>
                  Availability
                </p>
                <p className="text-ink text-sm font-semibold">
                  2 of 5 beta spots remaining.
                </p>
                <p className="text-ink-muted text-xs mt-1">
                  Applications close when spots fill. No exceptions.
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {status === "success" ? (
              <div className="reveal bg-white border border-growth-light/20 rounded-2xl p-10 text-center shadow-sm">
                <div className="text-5xl mb-5">🎉</div>
                <h3 className="font-display text-ink text-3xl font-semibold mb-3">
                  Application received.
                </h3>
                <p className="text-ink-muted leading-relaxed max-w-md mx-auto">
                  Thanks for applying! We'll review your application and reach out
                  within 24 hours. Check your inbox — if you're a fit, we'll be
                  in touch soon.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="reveal bg-white border border-ink-DEFAULT/8 rounded-2xl p-7 md:p-9 shadow-sm"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  {/* Name */}
                  <div>
                    <label className={labelClass}>Your Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Jane Smith"
                      value={form.name}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className={labelClass}>Email Address</label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="jane@yourstore.com"
                      value={form.email}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Store URL */}
                <div className="mb-5">
                  <label className={labelClass}>Shopify Store URL *</label>
                  <input
                    type="url"
                    name="storeUrl"
                    required
                    placeholder="https://yourstore.myshopify.com"
                    value={form.storeUrl}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  {/* Monthly revenue */}
                  <div>
                    <label className={labelClass}>Monthly Revenue *</label>
                    <select
                      name="revenue"
                      required
                      value={form.revenue}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="" disabled>
                        Select range
                      </option>
                      <option value="under-5k">Under $5k/month</option>
                      <option value="5k-20k">$5k – $20k/month</option>
                      <option value="20k-50k">$20k – $50k/month</option>
                      <option value="50k-100k">$50k – $100k/month</option>
                      <option value="100k+">$100k+/month</option>
                    </select>
                  </div>

                  {/* Monthly ad spend */}
                  <div>
                    <label className={labelClass}>Monthly Ad Spend</label>
                    <select
                      name="adSpend"
                      value={form.adSpend}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="" disabled>
                        Select range
                      </option>
                      <option value="none">Not running ads</option>
                      <option value="under-1k">Under $1k/month</option>
                      <option value="1k-5k">$1k – $5k/month</option>
                      <option value="5k-15k">$5k – $15k/month</option>
                      <option value="15k+">$15k+/month</option>
                    </select>
                  </div>
                </div>

                {/* Primary channel */}
                <div className="mb-5">
                  <label className={labelClass}>Primary Acquisition Channel</label>
                  <select
                    name="channel"
                    value={form.channel}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="" disabled>
                      How do you currently get customers?
                    </option>
                    <option value="paid-meta">Paid — Meta Ads</option>
                    <option value="paid-tiktok">Paid — TikTok Ads</option>
                    <option value="paid-google">Paid — Google Ads</option>
                    <option value="organic-social">Organic Social</option>
                    <option value="seo">SEO / Organic Search</option>
                    <option value="influencer">Influencer / UGC</option>
                    <option value="email">Email / SMS</option>
                    <option value="other">Other / Mixed</option>
                  </select>
                </div>

                {/* Biggest challenge */}
                <div className="mb-7">
                  <label className={labelClass}>
                    Biggest Growth Challenge Right Now *
                  </label>
                  <textarea
                    name="challenge"
                    required
                    rows={4}
                    placeholder="Tell us what's holding your growth back. Be specific — this helps us prioritize your audit and understand your situation before we start."
                    value={form.challenge}
                    onChange={handleChange}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full bg-ember text-white font-bold text-base py-4 rounded-xl hover:bg-ember-dark transition-all duration-200 shadow-lg shadow-ember/20 hover:shadow-ember/30 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {status === "loading" ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg
                        className="animate-spin w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                      Submitting...
                    </span>
                  ) : (
                    "Submit My Application →"
                  )}
                </button>

                {status === "error" && (
                  <p className="text-red-500 text-sm text-center mt-3">
                    Something went wrong. Please try again or email us at hi@adekunlerotimi.com
                  </p>
                )}

                <p className="text-xs text-ink-light text-center mt-4 leading-relaxed">
                  No spam. No automatic sign-ups. We review every application
                  personally and respond within 24 hours.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
