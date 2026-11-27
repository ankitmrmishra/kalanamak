"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Leaf,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "./ui/button";
import kalaNamakrice from "@/public/assets/PremiumKalanamakRicePouch.png";
import { useCartStore } from "@/store/cart-store";
import { PRODUCTS_CATALOG } from "@/lib/products";

const TRUST_PILLARS = [
  { icon: Leaf, label: "100% Organic", sub: "Zero pesticides" },
  { icon: Award, label: "GI Tagged #294", sub: "Siddharthnagar" },
  { icon: ShieldCheck, label: "2,500+ Yrs", sub: "Buddhist heritage" },
];

const Hero = () => {
  const { addItem, setCartOpen } = useCartStore();
  const starterProduct = PRODUCTS_CATALOG[0];

  const handleHeroShopNow = () => {
    const showcase = document.getElementById("bags-showcase");
    if (showcase) {
      showcase.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleQuickAddHero = () => {
    addItem(starterProduct, 1);
    setCartOpen(true);
    toast.success(`${starterProduct.shortTitle} added to your bag!`);
  };

  return (
    <section className="relative overflow-hidden pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-28">
      {/* Subtle architectural editorial grid + radial warmth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(23,23,18,0.12) 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="absolute -top-32 left-1/4 h-[420px] w-[420px] rounded-full bg-accent/10 blur-[120px]" />
        <div className="absolute bottom-0 right-1/5 h-[380px] w-[380px] rounded-full bg-gold/15 blur-[110px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-card/90 px-3.5 py-1.5 shadow-sm mb-6"
            >
              <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                2026 Harvest Reserve • GI Tagged
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-display text-4xl sm:text-5xl md:text-6xl xl:text-[68px] font-extrabold tracking-[-0.035em] text-primary leading-[1.04]"
            >
              The{" "}
              <span className="font-serif italic font-normal text-accent">
                Scented Black Pearl
              </span>{" "}
              of Ancient India.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              Cultivated in the sacred Terai belt of Siddharthnagar since the
              Buddhist era. Aromatic, micronutrient-rich Kalanamak rice sealed
              fresh from family farms to your kitchen.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5"
            >
              <Button
                type="button"
                onClick={handleHeroShopNow}
                className="group w-full sm:w-auto rounded-full bg-accent text-accent-foreground hover:bg-accent/90 px-8 h-12 text-base font-semibold shadow-xl shadow-accent/25 transition-all duration-300"
              >
                <ShoppingBag className="w-4 h-4" />
                Shop Now
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  const story = document.getElementById("story");
                  if (story) story.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full sm:w-auto rounded-full border-border bg-card/80 hover:bg-secondary hover:border-primary/30 text-foreground px-7 h-12 text-base font-medium transition-all"
              >
                Read Origin Story
              </Button>
            </motion.div>

            {/* Quick Offer Note */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="mt-4 flex items-center justify-center lg:justify-start gap-2 text-xs text-muted-foreground"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
              <span>
                Free shipping above ₹999 • Use{" "}
                <span className="font-mono font-semibold text-accent">
                  PEARL20
                </span>{" "}
                for 20% off
              </span>
            </motion.div>

            {/* Trust Pillars Grid */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="mt-10 grid grid-cols-3 gap-3 sm:gap-5 max-w-xl mx-auto lg:mx-0 pt-8 border-t border-border/80"
            >
              {TRUST_PILLARS.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col sm:flex-row items-center lg:items-start gap-2 text-center sm:text-left"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-secondary border border-border text-accent">
                    <item.icon className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="font-display text-xs sm:text-sm font-bold text-foreground leading-tight">
                      {item.label}
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      {item.sub}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Product Hero Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            <div className="relative w-full max-w-[420px] sm:max-w-[460px] rounded-[2rem] border border-border/90 bg-gradient-to-b from-card to-secondary/50 p-6 sm:p-8 shadow-[0_24px_70px_-15px_rgba(23,23,18,0.14)]">
              {/* Top Tag Bar inside card */}
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-accent-foreground">
                  <Sparkles className="w-3 h-3" />
                  Harvest Edition
                </span>
                <span className="font-mono text-xs font-semibold text-muted-foreground">
                  NET WT. 1 KG
                </span>
              </div>

              {/* Floating Product Pouch */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="relative mx-auto aspect-square w-64 sm:w-80"
              >
                <div className="absolute inset-6 rounded-full bg-accent/10 blur-2xl" />
                <Image
                  src={kalaNamakrice}
                  alt="Premium GI-Tagged Kalanamak Rice 1kg Pouch"
                  fill
                  priority
                  className="object-contain drop-shadow-[0_24px_32px_rgba(23,23,18,0.22)]"
                />
              </motion.div>

              {/* Floating Quick-Buy Bottom Bar inside Hero visual */}
              <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-background/95 backdrop-blur-md border border-border p-3.5 shadow-sm">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                    Starting Pack
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-xl font-bold text-foreground">
                      ₹{starterProduct.price}
                    </span>
                    <span className="font-mono text-xs line-through text-muted-foreground">
                      ₹{starterProduct.compareAtPrice}
                    </span>
                  </div>
                </div>
                <Button
                  type="button"
                  onClick={handleQuickAddHero}
                  className="rounded-full bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground px-4 h-10 text-xs font-semibold transition-colors"
                >
                  Quick Add
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
