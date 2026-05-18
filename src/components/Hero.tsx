"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import AppStoreModal from "./AppStoreModal";

type Platform = "ios" | "android" | null;

const FADE_UP = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
  }),
};

export default function Hero() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [modalPlatform, setModalPlatform] = useState<Platform>(null);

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
      className="relative min-h-screen flex items-center px-6 pt-24 pb-20 overflow-hidden"
    >
      {/* Background base */}
      <div className="absolute inset-0 bg-obsidian" />

      {/* Subtle grid lines */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(201,168,76,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(201,168,76,0.5) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      {/* ── Ambient glow system ── */}

      {/* Central glow — sits between the two columns */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          top: "50%",
          left: "50%",
          x: "-50%",
          y: "-50%",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(201,168,76,0.09) 0%, rgba(201,168,76,0.03) 40%, transparent 70%)",
          filter: "blur(40px)",
        }}
        animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Secondary warm amber orb — upper centre */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          top: "30%",
          left: "48%",
          x: "-50%",
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(226,201,126,0.07) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
        animate={{ y: [0, -18, 0], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Lower accent orb */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          bottom: "20%",
          left: "46%",
          x: "-50%",
          width: 240,
          height: 240,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(154,122,48,0.08) 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
        animate={{ y: [0, 14, 0], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      {/* Floating particles */}
      <AmbientParticles />

      {/* Vertical soft beam down the centre */}
      <div
        className="absolute pointer-events-none hidden lg:block"
        style={{
          top: "10%",
          bottom: "10%",
          left: "calc(50% - 0.5px)",
          width: 1,
          background: "linear-gradient(to bottom, transparent, rgba(201,168,76,0.12) 30%, rgba(201,168,76,0.18) 50%, rgba(201,168,76,0.12) 70%, transparent)",
          filter: "blur(1px)",
        }}
      />

      {/* Two-column layout */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

        {/* LEFT — text content */}
        <div>
          {/* Pill badge */}
          <motion.div
            variants={FADE_UP}
            custom={0}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-gold/20 bg-gold/5 text-gold text-sm font-medium mb-8 backdrop-blur-sm relative overflow-visible"
          >
            <span className="relative flex h-2 w-2 flex-shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gold" />
            </span>
            <SparkleText text="The most anticipated app of 2026" />
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={FADE_UP}
            custom={0.1}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="text-5xl sm:text-6xl md:text-7xl font-display font-bold leading-[1.05] tracking-tight mb-6"
          >
            <span className="text-cream">Find your perfect fit</span>
            <br />
            <span className="text-gradient-gold">in seconds.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={FADE_UP}
            custom={0.2}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="text-lg text-cream/50 max-w-lg leading-relaxed mb-10"
          >
          Discover outfits tailored to your style from thousands of looks and brands.
          </motion.p>

          {/* Waitlist form */}
          <motion.div
            variants={FADE_UP}
            custom={0.3}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            id="waitlist"
          >
            {status === "success" ? (
              <SuccessState email={email} />
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-md"
              >
                <div className="flex-1 relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                    className="w-full px-4 py-3.5 rounded-xl bg-surface border border-white/10 text-cream placeholder:text-muted focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20 transition-all duration-200 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="relative px-6 py-3.5 rounded-xl font-semibold text-sm text-obsidian bg-gradient-to-br from-gold-light to-gold hover:from-gold hover:to-gold-dark transition-all duration-300 disabled:opacity-70 shadow-lg shadow-gold/20 hover:shadow-gold/30 whitespace-nowrap"
                >
                  {status === "loading" ? (
                    <span className="flex items-center gap-2">
                      <LoadingSpinner />
                      Joining...
                    </span>
                  ) : (
                    "Get Early Access"
                  )}
                </button>
              </form>
            )}

            <p className="mt-4 text-xs text-muted">
              No spam. Unsubscribe anytime. Join{" "}
              <span className="text-gold">2,400+</span> style-forward early members.
            </p>
          </motion.div>

          {/* App store badges */}
          <motion.div
            variants={FADE_UP}
            custom={0.4}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="mt-8 flex items-center gap-3 flex-wrap"
          >
            {/* App Store */}
            <button
              onClick={() => setModalPlatform("ios")}
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-surface-2 border border-white/10 hover:border-gold/30 hover:bg-gold/5 transition-all duration-200 group"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" className="text-cream flex-shrink-0">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              <div className="text-left">
                <p className="text-cream/40 text-[10px] leading-none mb-0.5">Download on the</p>
                <p className="text-cream text-sm font-semibold leading-none">App Store</p>
              </div>
            </button>

            {/* Google Play */}
            <button
              onClick={() => setModalPlatform("android")}
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-surface-2 border border-white/10 hover:border-gold/30 hover:bg-gold/5 transition-all duration-200 group"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" className="text-cream flex-shrink-0">
                <path d="M3.18 23.76c.3.17.65.19.98.09l11.07-11.07L11.94 9.5 3.18 23.76zm16.4-10.51L16.7 11.6 5.64.55C5.31.46 4.96.48 4.66.65L15.92 11.9l3.66 1.35zM21.72 10.7l-3.35-1.93-3.2 3.2 3.2 3.2 3.37-1.95c.96-.56.96-1.96-.02-2.52zM3.18.24L11.94 9l3.29-3.28L4.16.15c-.34-.1-.69-.07-.98.09z"/>
              </svg>
              <div className="text-left">
                <p className="text-cream/40 text-[10px] leading-none mb-0.5">Get it on</p>
                <p className="text-cream text-sm font-semibold leading-none">Google Play</p>
              </div>
            </button>
          </motion.div>

          <AppStoreModal
            platform={modalPlatform}
            onClose={() => setModalPlatform(null)}
          />

          {/* Social proof avatars */}
          <motion.div
            variants={FADE_UP}
            custom={0.45}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="mt-8 flex items-center gap-3"
          >
            <AvatarStack />
            <div className="text-left">
              <div className="flex items-center gap-1 text-gold text-sm">
                {"★★★★★"}
              </div>
              <p className="text-xs text-muted mt-0.5">
                Loved by early testers
              </p>
            </div>
          </motion.div>
        </div>

        {/* RIGHT — iPhone video mockup */}
        <motion.div
          initial={{ opacity: 0, x: 40, scale: 0.95 }}
          animate={inView ? { opacity: 1, x: 0, scale: 1 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="flex justify-center items-center lg:justify-end"
        >
          <IPhoneMockup />
        </motion.div>
      </div>
    </section>
  );
}

function IPhoneMockup() {
  return (
    <div className="relative animate-float" style={{ width: 280 }}>
      {/* Glow behind phone */}
      <div className="absolute inset-0 -z-10 rounded-[44px] bg-gold/10 blur-3xl scale-110" />

      {/* Phone shell */}
      <div
        className="relative rounded-[44px] overflow-hidden border-[3px] border-white/10"
        style={{
          background: "linear-gradient(145deg, #1c1c1e, #2c2c2e)",
          boxShadow:
            "0 0 0 1px rgba(255,255,255,0.06), 0 40px 80px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.1)",
          aspectRatio: "9/19.5",
        }}
      >
        {/* Side buttons */}
        <div className="absolute -left-[4px] top-[90px] w-[3px] h-8 rounded-l-full bg-white/10" />
        <div className="absolute -left-[4px] top-[130px] w-[3px] h-12 rounded-l-full bg-white/10" />
        <div className="absolute -left-[4px] top-[150px] w-[3px] h-12 rounded-l-full bg-white/10" />
        <div className="absolute -right-[4px] top-[110px] w-[3px] h-16 rounded-r-full bg-white/10" />

        {/* Screen */}
        <div className="absolute inset-[2px] rounded-[42px] overflow-hidden bg-black">
          {/* Dynamic Island */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20 w-[90px] h-[30px] rounded-full bg-black border border-white/5" />

          {/* Video */}
          <video
            src="/videos/Untitled design.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Subtle screen glare */}
          <div
            className="absolute inset-0 pointer-events-none z-10"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, transparent 50%)",
            }}
          />
        </div>
      </div>

      {/* Reflection */}
      <div
        className="absolute bottom-[-30px] left-4 right-4 h-10 rounded-full blur-xl opacity-20"
        style={{ background: "radial-gradient(ellipse, #C9A84C, transparent)" }}
      />
    </div>
  );
}

function SuccessState({ email }: { email: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-start gap-3 py-4"
    >
      <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center">
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 11l5 5 9-9" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <p className="text-cream font-medium">You&apos;re on the list.</p>
      <p className="text-sm text-muted">
        We&apos;ll send your invite to <span className="text-gold">{email}</span>
      </p>
    </motion.div>
  );
}

const avatars = [
  { src: "/avatar-1.png", alt: "Early tester" },
  { src: "/avatar-2.png", alt: "Early tester" },
  { src: "/avatar-3.png", alt: "Early tester" },
  { src: "/avatar-4.png", alt: "Early tester" },
  { src: "/avatar-5.png", alt: "Early tester" },
];

function AvatarStack() {
  return (
    <div className="flex -space-x-2">
      {avatars.map((avatar, i) => (
        <div
          key={i}
          className="w-9 h-9 rounded-full border-2 border-obsidian overflow-hidden relative flex-shrink-0"
        >
          <Image
            src={avatar.src}
            alt={avatar.alt}
            fill
            className="object-cover object-top"
            sizes="36px"
          />
        </div>
      ))}
    </div>
  );
}

function LoadingSpinner() {
  return (
    <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  );
}

// Floating ambient particles scattered around the centre divide
const PARTICLES = [
  { x: "46%", y: "20%", size: 2,   delay: 0,   duration: 5.5 },
  { x: "51%", y: "35%", size: 1.5, delay: 1.2, duration: 7   },
  { x: "49%", y: "55%", size: 2.5, delay: 0.5, duration: 6   },
  { x: "53%", y: "70%", size: 1.5, delay: 2,   duration: 8   },
  { x: "44%", y: "42%", size: 2,   delay: 0.8, duration: 5   },
  { x: "56%", y: "28%", size: 1,   delay: 1.6, duration: 6.5 },
  { x: "48%", y: "80%", size: 2,   delay: 0.3, duration: 7.5 },
  { x: "52%", y: "15%", size: 1.5, delay: 2.4, duration: 5.8 },
];

function AmbientParticles() {
  return (
    <>
      {PARTICLES.map((p, i) => (
        <motion.div
          key={i}
          aria-hidden
          className="absolute pointer-events-none rounded-full hidden lg:block"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            background: "rgba(226,201,126,0.7)",
            boxShadow: `0 0 ${p.size * 3}px ${p.size}px rgba(201,168,76,0.4)`,
          }}
          animate={{
            opacity: [0, 0.8, 0],
            y: [0, -12, 0],
            scale: [0.8, 1.4, 0.8],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </>
  );
}

// Sparkle positions as % across the badge width, % vertical offset from center
const SPARKLES = [
  { x: "8%",  y: -10, delay: 0,    duration: 2.2, size: 7  },
  { x: "22%", y: 9,   delay: 0.6,  duration: 2.6, size: 5  },
  { x: "40%", y: -12, delay: 1.1,  duration: 2.0, size: 9  },
  { x: "58%", y: 11,  delay: 0.3,  duration: 2.8, size: 6  },
  { x: "74%", y: -8,  delay: 0.9,  duration: 2.3, size: 8  },
  { x: "90%", y: 10,  delay: 0.2,  duration: 2.5, size: 5  },
];

function Sparkle({ x, y, delay, duration, size }: { x: string; y: number; delay: number; duration: number; size: number }) {
  return (
    <motion.span
      aria-hidden
      className="pointer-events-none absolute"
      style={{ left: x, top: "50%", marginTop: y, translateX: "-50%", translateY: "-50%" }}
      animate={{
        opacity:  [0, 1, 0],
        scale:    [0.4, 1, 0.4],
        rotate:   [0, 90, 180],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        repeatDelay: 1.2,
        ease: "easeInOut",
      }}
    >
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
        <path
          d="M8 0 L9 7 L16 8 L9 9 L8 16 L7 9 L0 8 L7 7 Z"
          fill="#E2C97E"
        />
      </svg>
    </motion.span>
  );
}

function SparkleText({ text }: { text: string }) {
  return (
    <span className="relative inline-block">
      {SPARKLES.map((s, i) => (
        <Sparkle key={i} {...s} />
      ))}
      <span className="relative z-10">{text}</span>
    </span>
  );
}
