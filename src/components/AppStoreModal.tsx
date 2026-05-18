"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

type Platform = "ios" | "android" | null;

interface Props {
  platform: Platform;
  onClose: () => void;
}

export default function AppStoreModal({ platform, onClose }: Props) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  // Close on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setStatus("loading");
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("success");
  }

  const isIos = platform === "ios";

  return (
    <AnimatePresence>
      {platform && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            key="modal"
            className="fixed inset-0 z-50 flex items-center justify-center px-5 pointer-events-none"
          >
            <motion.div
              className="relative w-full max-w-md bg-surface border border-white/10 rounded-3xl p-8 shadow-2xl pointer-events-auto overflow-hidden"
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Glow */}
              <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-40 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-muted hover:text-cream transition-all duration-200"
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>

              {/* Platform icon */}
              <div className="flex justify-center mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center">
                  {isIos ? (
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" className="text-gold">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                    </svg>
                  ) : (
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" className="text-gold">
                      <path d="M3.18 23.76c.3.17.65.19.98.09l11.07-11.07L11.94 9.5 3.18 23.76zm16.4-10.51L16.7 11.6 5.64.55C5.31.46 4.96.48 4.66.65L15.92 11.9l3.66 1.35zM21.72 10.7l-3.35-1.93-3.2 3.2 3.2 3.2 3.37-1.95c.96-.56.96-1.96-.02-2.52zM3.18.24L11.94 9l3.29-3.28L4.16.15c-.34-.1-.69-.07-.98.09z"/>
                    </svg>
                  )}
                </div>
              </div>

              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mx-auto mb-4">
                    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                      <path d="M4 11l5 5 9-9" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3 className="text-cream text-xl font-semibold mb-2">You&apos;re on the list.</h3>
                  <p className="text-muted text-sm leading-relaxed">
                    We&apos;ll notify you the moment Swarve lands on the{" "}
                    <span className="text-gold">{isIos ? "App Store" : "Google Play Store"}</span>.
                  </p>
                </motion.div>
              ) : (
                <>
                  <div className="text-center mb-7">
                    <h3 className="text-cream text-xl font-semibold mb-2">
                      Be first when we go live
                    </h3>
                    <p className="text-muted text-sm leading-relaxed">
                      Swarve is coming to the{" "}
                      <span className="text-gold">{isIos ? "App Store" : "Google Play Store"}</span>{" "}
                      soon. Drop your email and we&apos;ll send you a direct download link the moment it launches.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-3">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      required
                      className="w-full px-4 py-3.5 rounded-xl bg-surface-2 border border-white/10 text-cream placeholder:text-muted focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20 transition-all duration-200 text-sm"
                    />
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="w-full py-3.5 rounded-xl font-semibold text-sm text-obsidian bg-gradient-to-br from-gold-light to-gold hover:from-gold hover:to-gold-dark transition-all duration-300 shadow-lg shadow-gold/20 hover:shadow-gold/30 disabled:opacity-70"
                    >
                      {status === "loading" ? (
                        <span className="flex items-center justify-center gap-2">
                          <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Saving your spot...
                        </span>
                      ) : (
                        "Notify Me at Launch"
                      )}
                    </button>
                  </form>

                  <p className="text-center text-xs text-muted mt-4">
                    No spam, ever. Just your launch notification.
                  </p>
                </>
              )}
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
