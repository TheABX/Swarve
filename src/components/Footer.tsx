"use client";

import { motion } from "framer-motion";

const links = {
  Product: ["Features", "How It Works", "Pricing", "Changelog"],
  Company: ["About", "Blog", "Careers", "Press"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
};

/** Pages that exist; every other footer link is still a placeholder. */
const itemHrefs: Record<string, string> = {
  "Privacy Policy": "/privacy",
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-surface border-t border-white/5 px-6 pt-16 pb-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <div className="mb-5">
              <span className="text-xl font-bold tracking-tight text-gradient-gold">Swarve</span>
            </div>
            <p className="text-muted text-sm leading-relaxed max-w-[200px]">
              AI-powered personal styling for the modern wardrobe.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <SocialIcon href="#" label="Twitter / X">
                <path d="M4 4l6.5 6.5M10 4H4v6M10 4l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </SocialIcon>
              <SocialIcon href="#" label="Instagram">
                <rect x="3" y="3" width="10" height="10" rx="3" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="8" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.5" />
                <path d="M11 5h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </SocialIcon>
              <SocialIcon href="#" label="TikTok">
                <path d="M9 3v6a3 3 0 1 1-3-3h.5M9 3c0 1.5 1 3 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </SocialIcon>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <p className="text-xs font-semibold text-cream/40 uppercase tracking-widest mb-4">
                {category}
              </p>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href={itemHrefs[item] ?? "#"}
                      className="text-sm text-muted hover:text-cream transition-colors duration-200"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
          <p>
            © {year} Lifephoria Pty Ltd. All rights reserved. ·{" "}
            <a href="mailto:support@swarve.app" className="hover:text-cream transition-colors duration-200">
              support@swarve.app
            </a>
          </p>
          <p className="flex items-center gap-1.5">
            Made with
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-gold"
            >
              <path
                d="M6 10.5S1 7 1 4a3 3 0 0 1 5-2.24A3 3 0 0 1 11 4c0 3-5 6.5-5 6.5z"
                fill="currentColor"
              />
            </svg>
            for fashion lovers
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="w-8 h-8 rounded-lg bg-surface-2 border border-white/8 flex items-center justify-center text-muted hover:text-cream hover:border-white/20 transition-all duration-200"
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {children}
      </svg>
    </a>
  );
}
