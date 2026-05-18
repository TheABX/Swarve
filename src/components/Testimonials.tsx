"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const testimonials = [
  {
    quote:
      "I've never felt this confident getting dressed. Swarve just gets my style better than I do.",
    name: "Amara O.",
    role: "Creative Director",
    avatar: "/avatar-1.png",
  },
  {
    quote:
      "Finally an AI tool that doesn't feel generic. The outfit curation is eerily on point for my minimalist vibe.",
    name: "James K.",
    role: "Architect",
    avatar: "/avatar-2.png",
  },
  {
    quote:
      "I uploaded my wardrobe on a Sunday and by Monday I had 30 new outfit ideas I'd never thought of. Wild.",
    name: "Priya M.",
    role: "Product Manager",
    avatar: "/avatar-3.png",
  },
];

const stats = [
  { value: "2,400+", label: "Waitlist members" },
  { value: "94%", label: "Style match accuracy" },
  { value: "8 min", label: "Avg. daily styling time saved" },
  { value: "50+", label: "Supported retailers" },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-28 md:py-40 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-surface" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-24"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-2xl bg-surface-2/60 border border-white/5"
            >
              <p className="text-3xl sm:text-4xl font-display font-bold text-gradient-gold mb-1">
                {stat.value}
              </p>
              <p className="text-sm text-muted">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="text-center mb-14"
        >
          <p className="text-gold text-sm font-semibold tracking-widest uppercase mb-4">
            Early Testers
          </p>
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-cream">
            People are already{" "}
            <span className="text-gradient-gold">obsessed.</span>
          </h2>
        </motion.div>

        {/* Testimonial cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.2 + i * 0.1,
              }}
              className="relative p-7 rounded-2xl bg-surface-2 border border-white/5 overflow-hidden group hover:border-gold/15 transition-colors duration-500"
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Stars */}
              <div className="flex gap-0.5 text-gold text-sm mb-5">
                {"★★★★★"}
              </div>

              {/* Quote */}
              <blockquote className="text-cream/80 text-sm leading-relaxed mb-7">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full overflow-hidden relative flex-shrink-0 border border-white/10">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    fill
                    className="object-cover object-top"
                    sizes="36px"
                  />
                </div>
                <div>
                  <p className="text-cream text-sm font-medium">{t.name}</p>
                  <p className="text-muted text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
