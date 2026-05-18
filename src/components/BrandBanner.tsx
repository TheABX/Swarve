"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const brands = [
  "Zara", "H&M", "Nike", "Adidas", "Gucci", "Prada", "Levi's",
  "Uniqlo", "ASOS", "Mango", "Ralph Lauren", "Calvin Klein",
  "Versace", "Balenciaga", "Off-White", "Stone Island",
  "Acne Studios", "A.P.C.", "COS", "Jacquemus",
];

// Duplicate for seamless loop
const ticker = [...brands, ...brands];

export default function BrandBanner() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="relative py-16 overflow-hidden bg-obsidian">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />

      {/* Heading */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="text-center text-sm font-medium tracking-widest uppercase text-muted mb-10"
      >
        Shop your look from thousands of leading brands
      </motion.p>

      {/* Ticker wrapper — fade edges */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-r from-obsidian to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-l from-obsidian to-transparent pointer-events-none" />

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex"
          style={{ width: "max-content" }}
        >
          <motion.div
            className="flex items-center gap-10"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 28,
              ease: "linear",
              repeat: Infinity,
            }}
          >
            {ticker.map((brand, i) => (
              <div key={i} className="flex items-center gap-10 flex-shrink-0">
                <span className="text-cream/25 font-semibold text-lg tracking-wide whitespace-nowrap hover:text-gold/60 transition-colors duration-300 cursor-default select-none">
                  {brand}
                </span>
                <span className="text-gold/15 text-xs">✦</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
