"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 80], [0, 1]);

  useEffect(() => {
    const unsub = scrollY.on("change", (v) => setScrolled(v > 40));
    return unsub;
  }, [scrollY]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <motion.div
        style={{ opacity }}
        className="absolute inset-0 bg-obsidian/80 backdrop-blur-xl border-b border-white/5"
      />
      <nav className="relative max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex items-center gap-2"
        >
          <SwarveWordmark />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        >
          <a
            href="#waitlist"
            className="text-sm font-medium text-cream/80 hover:text-cream transition-colors duration-200 border border-white/10 hover:border-gold/40 px-4 py-2 rounded-full hover:bg-gold/5"
          >
            Join Waitlist
          </a>
        </motion.div>
      </nav>
    </header>
  );
}

function SwarveWordmark() {
  return (
    <span className="text-3xl font-bold tracking-tight text-gradient-gold">
      Swarve
    </span>
  );
}
