"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Copy, Sparkles, Tag, X } from "lucide-react";
import { toast } from "sonner";
import { useCartStore } from "@/store/cart-store";
import { PROMO_CODE } from "@/lib/products";

const BANNER_MESSAGES = [
  {
    tag: "HARVEST SALE",
    text: "Flat 20% Off GI-Tagged Kalanamak Rice",
  },
  {
    tag: "CODE: PEARL20",
    text: "Tap to Copy & Unlock Instant Savings",
  },
  {
    tag: "FREE SHIPPING",
    text: "Complimentary Express Delivery Above ₹999",
  },
  {
    tag: "FRESH BATCH",
    text: "2026 Siddharthnagar Reserve Now Shipping",
  },
];

const SalesBanner = () => {
  const { isBannerVisible, setBannerVisible, setSalesPopupOpen, applyPromo } =
    useCartStore();

  const handleCopyCode = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(PROMO_CODE).catch(() => {});
    }
    applyPromo(PROMO_CODE);
    toast.success(`Promo code ${PROMO_CODE} copied & applied!`, {
      description: "20% harvest discount ready in your bag.",
    });
  };

  return (
    <AnimatePresence>
      {isBannerVisible && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="relative z-50 w-full bg-primary text-primary-foreground border-b border-white/10 overflow-hidden"
        >
          <div className="flex items-center justify-between px-3 sm:px-6 py-2 gap-3">
            {/* Live Tomato Red indicator pill */}
            <button
              type="button"
              onClick={() => setSalesPopupOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 shrink-0 rounded-full bg-accent/15 border border-accent/40 px-2.5 py-0.5 text-[11px] font-mono uppercase tracking-wider text-white hover:bg-accent transition-colors"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-80" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              Live Sale
            </button>

            {/* Running Marquee Track */}
            <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
              <div className="animate-marquee items-center gap-8">
                {[...BANNER_MESSAGES, ...BANNER_MESSAGES].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2.5 whitespace-nowrap text-xs sm:text-[13px]"
                  >
                    <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent-foreground">
                      <Tag className="w-2.5 h-2.5" />
                      {item.tag}
                    </span>
                    <span className="font-medium text-primary-foreground/95 tracking-tight">
                      {item.text}
                    </span>
                    <span className="text-accent/70 mx-2">•</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Quick Actions */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleCopyCode}
                className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 px-2.5 py-1 text-[11px] font-mono text-primary-foreground transition-colors"
                title="Copy promo code"
              >
                <Copy className="w-3 h-3 text-accent" />
                {PROMO_CODE}
              </button>

              <button
                type="button"
                onClick={() => setSalesPopupOpen(true)}
                className="inline-flex items-center gap-1 rounded-full bg-accent hover:bg-accent/90 px-2.5 sm:px-3 py-1 text-[11px] font-semibold text-accent-foreground transition-all"
              >
                <Sparkles className="w-3 h-3 hidden sm:inline" />
                <span>Claim 20%</span>
                <ArrowUpRight className="w-3 h-3" />
              </button>

              <button
                type="button"
                onClick={() => setBannerVisible(false)}
                aria-label="Dismiss announcement banner"
                className="p-1 rounded-full text-primary-foreground/60 hover:text-primary-foreground hover:bg-white/10 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SalesBanner;
