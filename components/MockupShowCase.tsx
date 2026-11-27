"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  Check,
  Package,
  Scale,
  ShoppingBag,
  Sparkles,
  Star,
  Utensils,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "./ui/button";
import { PRODUCTS_CATALOG, ProductItem } from "@/lib/products";
import { useCartStore } from "@/store/cart-store";
import { cn } from "@/lib/utils";

const MockupShowCase = () => {
  const [selectedId, setSelectedId] = useState<string>(PRODUCTS_CATALOG[1].id);
  const { addItem, setCartOpen } = useCartStore();

  const activeProduct: ProductItem =
    PRODUCTS_CATALOG.find((p) => p.id === selectedId) || PRODUCTS_CATALOG[0];

  const savingsPercent = Math.round(
    ((activeProduct.compareAtPrice - activeProduct.price) /
      activeProduct.compareAtPrice) *
      100
  );

  const handleShopNow = (product: ProductItem) => {
    addItem(product, 1);
    setCartOpen(true);
    toast.success(`${product.shortTitle} added to your bag`, {
      description: `₹${product.price.toLocaleString("en-IN")} • Ready for dispatch`,
    });
  };

  return (
    <section
      id="bags-showcase"
      className="relative py-16 sm:py-24 border-y border-border/70 bg-secondary/40"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Packaging & Bag Mockups</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] text-primary leading-[1.08]">
              Crafted Bags,{" "}
              <span className="font-serif italic font-normal text-accent">
                Sealed for Aroma.
              </span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md">
            Choose from aroma-lock stand-up pouches, breathable heirloom burlap
            sacks, or our illustrated Kapilvastu collector tote.
          </p>
        </div>

        {/* Interactive Bag Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Studio Stage */}
          <div className="lg:col-span-6 relative flex flex-col justify-between rounded-3xl border border-border bg-card p-6 sm:p-10 shadow-sm overflow-hidden min-h-[380px] sm:min-h-[460px]">
            <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-accent/10 blur-3xl pointer-events-none" />

            {/* Top Specs Row */}
            <div className="relative z-10 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent text-accent-foreground px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider">
                Save {savingsPercent}%
              </span>
              <span className="font-mono text-xs text-muted-foreground border border-border rounded-full px-3 py-1 bg-background">
                {activeProduct.batch}
              </span>
            </div>

            {/* Animated Bag Image */}
            <div className="relative z-10 flex-1 flex items-center justify-center my-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProduct.id}
                  initial={{ opacity: 0, scale: 0.92, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-64 w-64 sm:h-80 sm:w-80"
                >
                  <Image
                    src={activeProduct.image}
                    alt={activeProduct.title}
                    fill
                    className="object-contain drop-shadow-[0_22px_34px_rgba(23,23,18,0.18)]"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Pack Strip */}
            <div className="relative z-10 grid grid-cols-3 gap-2 rounded-2xl bg-secondary/70 border border-border p-3 text-center">
              <div className="flex flex-col items-center">
                <Scale className="w-3.5 h-3.5 text-accent mb-1" />
                <span className="font-mono text-xs font-bold text-foreground">
                  {activeProduct.weight}
                </span>
                <span className="text-[10px] text-muted-foreground">Net Wt</span>
              </div>
              <div className="flex flex-col items-center border-x border-border">
                <Utensils className="w-3.5 h-3.5 text-accent mb-1" />
                <span className="font-mono text-xs font-bold text-foreground">
                  {activeProduct.servings}
                </span>
                <span className="text-[10px] text-muted-foreground">Yield</span>
              </div>
              <div className="flex flex-col items-center">
                <Package className="w-3.5 h-3.5 text-accent mb-1" />
                <span className="font-mono text-xs font-bold text-foreground">
                  GI #294
                </span>
                <span className="text-[10px] text-muted-foreground">Origin</span>
              </div>
            </div>
          </div>

          {/* Right Bag Details & Selector */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6 rounded-3xl border border-border bg-card p-6 sm:p-10 shadow-sm">
            <div>
              {/* Selector Tabs */}
              <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-3">
                Select Bag Mockup & Size
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-7">
                {PRODUCTS_CATALOG.map((item) => {
                  const isActive = item.id === activeProduct.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className={cn(
                        "relative rounded-2xl border p-3 text-left transition-all duration-200",
                        isActive
                          ? "border-accent bg-accent/5 shadow-sm"
                          : "border-border bg-background hover:border-primary/30"
                      )}
                    >
                      <div className="font-mono text-xs font-bold text-foreground">
                        {item.weight}
                      </div>
                      <div className="text-[11px] text-muted-foreground truncate mt-0.5">
                        ₹{item.price.toLocaleString("en-IN")}
                      </div>
                      {isActive && (
                        <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-accent" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Active Product Info */}
              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center gap-0.5 text-accent">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-accent" />
                  ))}
                </div>
                <span className="font-mono text-xs font-semibold text-foreground">
                  {activeProduct.rating}
                </span>
                <span className="text-xs text-muted-foreground">
                  ({activeProduct.reviews} verified orders)
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-primary">
                {activeProduct.title}
              </h3>

              <p className="mt-2.5 text-sm sm:text-base text-muted-foreground leading-relaxed">
                {activeProduct.description}
              </p>

              <div className="mt-4 inline-flex items-center gap-2 rounded-xl bg-secondary/80 px-3 py-1.5 text-xs font-medium text-secondary-foreground">
                <Package className="w-3.5 h-3.5 text-accent" />
                {activeProduct.packaging}
              </div>

              <ul className="mt-5 space-y-2.5">
                {activeProduct.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-2.5 text-sm text-foreground"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                      <Check className="w-3 h-3" />
                    </span>
                    {feat}
                  </li>
                ))}
              </ul>
            </div>

            {/* Pricing & Shop Now CTA */}
            <div className="pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  Harvest Sale Price
                </div>
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-3xl sm:text-4xl font-bold text-primary">
                    ₹{activeProduct.price.toLocaleString("en-IN")}
                  </span>
                  <span className="font-mono text-base line-through text-muted-foreground">
                    ₹{activeProduct.compareAtPrice.toLocaleString("en-IN")}
                  </span>
                  <span className="rounded-full bg-accent/15 text-accent px-2 py-0.5 font-mono text-xs font-bold">
                    -{savingsPercent}%
                  </span>
                </div>
              </div>

              <Button
                type="button"
                onClick={() => handleShopNow(activeProduct)}
                className="group rounded-full bg-accent text-accent-foreground hover:bg-accent/90 px-7 h-12 text-sm font-semibold shadow-lg shadow-accent/25"
              >
                <ShoppingBag className="w-4 h-4" />
                Shop Now
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
        </div>

        {/* All 4 Bags Strip for Instant Comparison */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PRODUCTS_CATALOG.map((bag) => (
            <motion.div
              key={bag.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedId(bag.id)}
              className={cn(
                "cursor-pointer group rounded-2xl border bg-card p-4 flex items-center gap-4 transition-all",
                bag.id === activeProduct.id
                  ? "border-accent ring-1 ring-accent/30 shadow-md"
                  : "border-border hover:border-accent/50"
              )}
            >
              <div className="relative h-20 w-16 shrink-0 rounded-xl bg-secondary/60 p-1.5">
                <Image
                  src={bag.image}
                  alt={bag.shortTitle}
                  fill
                  className="object-contain group-hover:scale-105 transition-transform"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-mono text-[10px] uppercase tracking-wider text-accent font-semibold">
                  {bag.weight}
                </div>
                <div className="font-display text-sm font-bold text-foreground truncate">
                  {bag.shortTitle}
                </div>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="font-mono text-sm font-bold text-primary">
                    ₹{bag.price}
                  </span>
                  <span className="font-mono text-[11px] line-through text-muted-foreground">
                    ₹{bag.compareAtPrice}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleShopNow(bag);
                }}
                aria-label={`Shop ${bag.shortTitle}`}
                className="shrink-0 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground group-hover:bg-accent group-hover:text-accent-foreground transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MockupShowCase;
