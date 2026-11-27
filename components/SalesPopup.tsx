"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import {
  ArrowRight,
  Check,
  Clock,
  Copy,
  Flame,
  Sparkles,
  Tag,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "./ui/button";
import { useCartStore } from "@/store/cart-store";
import { PRODUCTS_CATALOG, PROMO_CODE } from "@/lib/products";
import pouchImg from "@/public/assets/SDR-RICE 5kg Kalanamak Pouch Mockup.png";

const STORAGE_KEY = "kalanamak_sale_popup_seen_v1";

const SalesPopup = () => {
  const { isSalesPopupOpen, setSalesPopupOpen, applyPromo, addItem, setCartOpen } =
    useCartStore();
  const [copied, setCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    hours: 11,
    minutes: 42,
    seconds: 18,
  });

  // Auto-show popup shortly after landing if not seen this session
  useEffect(() => {
    try {
      const alreadySeen = sessionStorage.getItem(STORAGE_KEY);
      if (!alreadySeen) {
        const timer = setTimeout(() => {
          setSalesPopupOpen(true);
          sessionStorage.setItem(STORAGE_KEY, "1");
        }, 2800);
        return () => clearTimeout(timer);
      }
    } catch {
      // Ignore storage access errors in restricted contexts
    }
  }, [setSalesPopupOpen]);

  // Countdown tick
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0)
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0)
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 11, minutes: 59, seconds: 59 };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Close on Escape
  useEffect(() => {
    if (!isSalesPopupOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSalesPopupOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isSalesPopupOpen, setSalesPopupOpen]);

  const handleCopyPromo = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(PROMO_CODE).catch(() => {});
    }
    applyPromo(PROMO_CODE);
    setCopied(true);
    toast.success(`Code ${PROMO_CODE} applied!`, {
      description: "20% off will be calculated in your shopping bag.",
    });
    setTimeout(() => setCopied(false), 2500);
  };

  const handleShopSale = () => {
    applyPromo(PROMO_CODE);
    setSalesPopupOpen(false);
    const el = document.getElementById("bags-showcase");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      const featured = PRODUCTS_CATALOG[1];
      addItem(featured, 1);
      setCartOpen(true);
    }
  };

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <>
      {/* Persistent subtle floating pill so the popup can always be re-opened */}
      <AnimatePresence>
        {!isSalesPopupOpen && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setSalesPopupOpen(true)}
            className="fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground border border-accent/40 px-4 py-2.5 shadow-xl shadow-black/15 hover:border-accent transition-colors"
          >
            <span className="flex h-2.5 w-2.5 rounded-full bg-accent animate-pulse" />
            <span className="font-mono text-xs font-semibold tracking-wide">
              20% OFF SALE
            </span>
            <Tag className="w-3.5 h-3.5 text-accent" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Sales Popup Modal */}
      <AnimatePresence>
        {isSalesPopupOpen && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sales-popup-title"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSalesPopupOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Surface */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl bg-card border border-border shadow-2xl grid grid-cols-1 md:grid-cols-12"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={() => setSalesPopupOpen(false)}
                aria-label="Close sales popup"
                className="absolute top-3.5 right-3.5 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-background/90 border border-border text-foreground hover:bg-accent hover:text-accent-foreground hover:border-accent transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Left Visual Panel */}
              <div className="md:col-span-5 relative bg-primary text-primary-foreground p-6 flex flex-col justify-between overflow-hidden min-h-[210px]">
                <div className="absolute -top-16 -left-16 w-48 h-48 rounded-full bg-accent/25 blur-2xl pointer-events-none" />
                <div className="absolute -bottom-16 -right-12 w-44 h-44 rounded-full bg-gold/20 blur-2xl pointer-events-none" />

                <div className="relative z-10">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-accent-foreground">
                    <Flame className="w-3.5 h-3.5" />
                    Harvest Flash Sale
                  </span>
                </div>

                <div className="relative z-10 my-4 flex items-center justify-center">
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="relative w-36 h-44 sm:w-44 sm:h-52"
                  >
                    <Image
                      src={pouchImg}
                      alt="Kalanamak 5kg Harvest Pack"
                      fill
                      className="object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)]"
                    />
                  </motion.div>
                </div>

                <div className="relative z-10 flex items-center justify-between text-xs font-mono text-primary-foreground/80 border-t border-white/10 pt-3">
                  <span>GI TAG #294</span>
                  <span className="text-accent font-semibold">UP TO 20% OFF</span>
                </div>
              </div>

              {/* Right Offer Content */}
              <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-card">
                <div>
                  <div className="flex items-center gap-2 text-accent font-mono text-xs uppercase tracking-widest mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Limited Fresh Batch</span>
                  </div>

                  <h3
                    id="sales-popup-title"
                    className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground leading-[1.12]"
                  >
                    Unlock{" "}
                    <span className="font-serif italic font-normal text-accent">
                      20% Off
                    </span>{" "}
                    Your First Harvest Bag
                  </h3>

                  <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">
                    Experience authentic Siddharthnagar Kalanamak rice straight from
                    the 2026 harvest — plus complimentary express delivery on orders
                    over ₹999.
                  </p>

                  {/* Countdown Timer */}
                  <div className="mt-5 flex items-center gap-3 rounded-2xl bg-secondary/70 border border-border px-4 py-3">
                    <Clock className="w-4 h-4 text-accent shrink-0" />
                    <span className="text-xs font-medium text-secondary-foreground">
                      Offer ends in
                    </span>
                    <div className="ml-auto flex items-center gap-1.5 font-mono text-sm font-semibold text-foreground tabular-nums">
                      <span className="rounded-md bg-background px-2 py-0.5 border border-border">
                        {pad(timeLeft.hours)}h
                      </span>
                      <span className="text-accent">:</span>
                      <span className="rounded-md bg-background px-2 py-0.5 border border-border">
                        {pad(timeLeft.minutes)}m
                      </span>
                      <span className="text-accent">:</span>
                      <span className="rounded-md bg-background px-2 py-0.5 border border-border">
                        {pad(timeLeft.seconds)}s
                      </span>
                    </div>
                  </div>

                  {/* Promo Code Box */}
                  <div className="mt-4 flex items-center justify-between gap-2 rounded-2xl border border-dashed border-accent/60 bg-accent/5 px-4 py-3">
                    <div>
                      <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                        Use Harvest Code
                      </div>
                      <div className="font-mono text-lg font-bold tracking-widest text-accent">
                        {PROMO_CODE}
                      </div>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleCopyPromo}
                      className="rounded-full border-accent/40 text-foreground hover:bg-accent hover:text-accent-foreground font-mono text-xs"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Applied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy Code
                        </>
                      )}
                    </Button>
                  </div>
                </div>

                {/* CTAs */}
                <div className="mt-6 flex flex-col sm:flex-row items-center gap-2.5">
                  <Button
                    type="button"
                    onClick={handleShopSale}
                    className="w-full rounded-full bg-accent text-accent-foreground hover:bg-accent/90 h-11 text-sm font-semibold shadow-lg shadow-accent/25"
                  >
                    Shop Harvest Sale
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                  <button
                    type="button"
                    onClick={() => setSalesPopupOpen(false)}
                    className="w-full sm:w-auto shrink-0 px-4 py-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Maybe later
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SalesPopup;
