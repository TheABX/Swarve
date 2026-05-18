"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

export default function WaitlistCTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setStatus("loading");
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("success");
  }

  return (
    <section
      ref={ref}
      className="relative py-28 md:py-40 px-6 overflow-hidden"
    >
      <div className="absolute inset-0 bg-obsidian" />

      {/* Large glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[700px] h-[400px] rounded-full bg-gold/[0.06] blur-3xl" />
      </div>

      {/* Ring ornament */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-gold/5 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-gold/3 pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gold/10 border border-gold/20 mb-8">
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M14 2l3.5 7.5L26 11l-6 5.5 1.5 8.5L14 21l-7.5 4L8 16.5 2 11l8.5-1.5L14 2z"
                stroke="#C9A84C"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="rgba(201,168,76,0.1)"
              />
            </svg>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-cream leading-tight mb-6">
            Be the first to dress{" "}
            <span className="text-gradient-gold">smarter.</span>
          </h2>
          <p className="text-cream/50 text-lg mb-12 max-w-lg mx-auto">
            We&apos;re launching to a select group of early members. Claim your
            spot and get exclusive founding member perks.
          </p>

          {status === "success" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-4"
            >
              <div className="w-14 h-14 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center">
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 26 26"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5 13l6 6 10-10"
                    stroke="#C9A84C"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <p className="text-xl font-semibold text-cream">
                You&apos;re in! Welcome to Swarve.
              </p>
              <p className="text-muted text-sm">
                Check your inbox for a confirmation — we&apos;ll be in touch soon.
              </p>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 px-5 py-4 rounded-xl bg-surface border border-white/10 text-cream placeholder:text-muted focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20 transition-all duration-200"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="px-7 py-4 rounded-xl font-semibold text-obsidian bg-gradient-to-br from-gold-light to-gold hover:from-gold hover:to-gold-dark transition-all duration-300 shadow-lg shadow-gold/20 hover:shadow-gold/35 disabled:opacity-70 whitespace-nowrap"
              >
                {status === "loading" ? "Joining..." : "Claim My Spot"}
              </button>
            </form>
          )}

          <div className="mt-8 flex items-center justify-center gap-6 flex-wrap">
            {["No credit card required", "Free founding membership", "Priority access"].map(
              (perk) => (
                <div
                  key={perk}
                  className="flex items-center gap-1.5 text-xs text-muted"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2.5 7l3.5 3.5 5.5-6"
                      stroke="#C9A84C"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {perk}
                </div>
              )
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
