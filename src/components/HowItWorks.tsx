"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    number: "01",
    title: "Upload your selfie",
    description:
      "Upload one clear photo and let Swarve create your personalised AI model. That's all it takes to get started.",
    detail: "Takes under 30 seconds",
  },
  {
    number: "02",
    title: "Choose your style",
    description:
      "Streetwear, classy, old money, gym fits, coastal, nightlife, winter, business and more. Pick an aesthetic and make it yours.",
    detail: "Endless aesthetics",
  },
  {
    number: "03",
    title: "Generate your looks instantly",
    description:
      "See yourself wearing curated outfits in seconds and shop similar pieces from our retail partners. New looks, every day.",
    detail: "New looks every day",
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-28 md:py-40 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-obsidian" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gradient-radial from-gold/[0.05] to-transparent blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-gold text-sm font-semibold tracking-widest uppercase mb-4">
              How It Works
            </p>
            <h2 className="text-4xl sm:text-5xl font-display font-bold text-cream leading-tight mb-6">
              Upload once.{" "}
              <span className="text-gradient-gold">Generate endless styles.</span>
            </h2>
            <p className="text-cream/50 leading-relaxed">
              One selfie is all it takes. Swarve builds your AI model and dresses
              you in any aesthetic — instantly, endlessly, and made to feel like you.
            </p>

            <motion.a
              href="#waitlist"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="inline-flex items-center gap-2 mt-10 text-gold text-sm font-medium hover:gap-3 transition-all duration-200"
            >
              Join the waitlist
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.a>
          </motion.div>

          {/* Right: steps */}
          <div className="space-y-px">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.15 + i * 0.12,
                }}
                className="group relative flex gap-6 p-7 rounded-2xl hover:bg-surface-2/60 transition-colors duration-300 border border-transparent hover:border-white/5"
              >
                {/* Step number */}
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-surface-2 border border-white/8 flex items-center justify-center group-hover:border-gold/20 group-hover:bg-gold/5 transition-all duration-300">
                  <span className="text-xs font-bold text-gold tracking-wider">
                    {step.number}
                  </span>
                </div>

                {/* Connector line (not on last) */}
                {i < steps.length - 1 && (
                  <div className="absolute left-[43px] top-[76px] bottom-0 w-px bg-gradient-to-b from-gold/20 to-transparent h-8" />
                )}

                <div>
                  <h3 className="text-cream font-semibold text-lg mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed mb-3">
                    {step.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs text-gold/70 bg-gold/5 border border-gold/10 px-2.5 py-1 rounded-full">
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 10 10"
                      fill="currentColor"
                    >
                      <circle cx="5" cy="5" r="5" opacity="0.4" />
                      <circle cx="5" cy="5" r="2.5" />
                    </svg>
                    {step.detail}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
