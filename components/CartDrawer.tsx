"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "./ui/button";
import { useCartStore } from "@/store/cart-store";
import {
  FREE_SHIPPING_THRESHOLD,
  PRODUCTS_CATALOG,
  PROMO_CODE,
  PROMO_DISCOUNT_PERCENT,
} from "@/lib/products";

const CartDrawer = () => {
  const {
    items,
    isCartOpen,
    setCartOpen,
    updateQuantity,
    removeItem,
    addItem,
    appliedPromo,
    applyPromo,
  } = useCartStore();

  const [promoInput, setPromoInput] = useState("");

  const subtotal = items.reduce(
    (sum, entry) => sum + entry.product.price * entry.quantity,
    0
  );

  const discount = appliedPromo
    ? Math.round((subtotal * PROMO_DISCOUNT_PERCENT) / 100)
    : 0;
  const finalTotal = Math.max(0, subtotal - discount);
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - finalTotal
  );
  const shippingProgress = Math.min(
    100,
    Math.round((finalTotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const ok = applyPromo(promoInput);
    if (ok) {
      toast.success(`Code ${PROMO_CODE} applied (${PROMO_DISCOUNT_PERCENT}% off)!`);
      setPromoInput("");
    } else {
      toast.error("Invalid promo code", {
        description: `Try ${PROMO_CODE} for 20% off your harvest order.`,
      });
    }
  };

  const handleCheckout = () => {
    toast.success("Proceeding to Heritage Checkout", {
      description: `Order total ₹${finalTotal.toLocaleString("en-IN")} — farm-direct dispatch ready.`,
    });
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          className="fixed inset-0 z-[95] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Bag"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 340, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-card border-l border-border shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <ShoppingBag className="w-4 h-4" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-foreground">
                    Your Harvest Bag
                  </h2>
                  <p className="text-xs font-mono text-muted-foreground">
                    {items.reduce((a, b) => a + b.quantity, 0)} item(s) selected
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close bag"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border hover:border-accent hover:text-accent transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Free Shipping Meter */}
            <div className="bg-secondary/60 px-6 py-3 border-b border-border">
              <div className="flex items-center gap-2 text-xs font-medium text-foreground mb-1.5">
                <Truck className="w-3.5 h-3.5 text-accent shrink-0" />
                {remainingForFreeShipping === 0 && items.length > 0 ? (
                  <span>
                    Unlocked <strong className="text-accent">Free Express Shipping</strong>!
                  </span>
                ) : (
                  <span>
                    Add{" "}
                    <strong className="font-mono text-accent">
                      ₹{remainingForFreeShipping.toLocaleString("en-IN")}
                    </strong>{" "}
                    more for Free Express Shipping
                  </span>
                )}
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-border">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${shippingProgress}%` }}
                  transition={{ duration: 0.4 }}
                  className="h-full rounded-full bg-accent"
                />
              </div>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center text-center py-12">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary mb-4">
                    <ShoppingBag className="w-7 h-7 text-muted-foreground" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    Your bag is empty
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground max-w-xs">
                    Start with our signature GI-tagged Kalanamak packs from
                    Siddharthnagar.
                  </p>
                  <div className="mt-6 w-full space-y-2">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                      Quick Add Popular Packs
                    </p>
                    {PRODUCTS_CATALOG.slice(0, 2).map((prod) => (
                      <button
                        key={prod.id}
                        type="button"
                        onClick={() => {
                          addItem(prod, 1);
                          toast.success(`${prod.shortTitle} added to bag`);
                        }}
                        className="flex items-center justify-between w-full rounded-2xl border border-border bg-background p-3 hover:border-accent transition-colors text-left"
                      >
                        <div className="flex items-center gap-3">
                          <div className="relative h-12 w-12 rounded-xl bg-secondary p-1 shrink-0">
                            <Image
                              src={prod.image}
                              alt={prod.title}
                              fill
                              className="object-contain"
                            />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-foreground">
                              {prod.shortTitle}
                            </div>
                            <div className="font-mono text-xs text-accent font-semibold">
                              ₹{prod.price}
                            </div>
                          </div>
                        </div>
                        <span className="rounded-full bg-accent/10 text-accent px-3 py-1 text-xs font-semibold">
                          + Add
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                items.map(({ product, quantity }) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 24 }}
                    className="flex gap-4 rounded-2xl border border-border bg-background p-3.5"
                  >
                    <div className="relative h-20 w-20 shrink-0 rounded-xl bg-secondary/70 p-2">
                      <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-contain"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h4 className="font-display text-sm font-semibold text-foreground truncate">
                            {product.shortTitle}
                          </h4>
                          <span className="font-mono text-[11px] text-muted-foreground">
                            {product.weight} • {product.batch}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(product.id)}
                          aria-label={`Remove ${product.shortTitle}`}
                          className="text-muted-foreground hover:text-accent transition-colors p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full border border-border bg-card">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, quantity - 1)}
                            aria-label="Decrease quantity"
                            className="p-1.5 text-foreground hover:text-accent transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 font-mono text-xs font-semibold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, quantity + 1)}
                            aria-label="Increase quantity"
                            className="p-1.5 text-foreground hover:text-accent transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <div className="text-right">
                          <span className="font-mono text-sm font-bold text-foreground">
                            ₹{(product.price * quantity).toLocaleString("en-IN")}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer Checkout */}
            {items.length > 0 && (
              <div className="border-t border-border bg-background p-6 space-y-4">
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-accent absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder={`Promo code (${PROMO_CODE})`}
                      className="w-full h-10 rounded-full border border-input bg-card pl-8 pr-3 text-xs font-mono uppercase placeholder:normal-case focus:outline-none focus:ring-1 focus:ring-accent"
                    />
                  </div>
                  <Button
                    type="submit"
                    variant="outline"
                    className="rounded-full h-10 px-4 text-xs font-semibold border-border hover:border-accent"
                  >
                    Apply
                  </Button>
                </form>

                {appliedPromo && (
                  <div className="flex items-center justify-between rounded-xl bg-accent/10 border border-accent/25 px-3 py-2 text-xs">
                    <span className="flex items-center gap-1.5 font-mono font-semibold text-accent">
                      <Sparkles className="w-3.5 h-3.5" />
                      {appliedPromo} ({PROMO_DISCOUNT_PERCENT}% OFF)
                    </span>
                    <span className="font-mono font-bold text-accent">
                      -₹{discount.toLocaleString("en-IN")}
                    </span>
                  </div>
                )}

                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span className="font-mono">
                      ₹{subtotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-foreground pt-1 border-t border-border">
                    <span>Total</span>
                    <span className="font-mono text-lg text-accent">
                      ₹{finalTotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                <Button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full h-12 rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold text-sm shadow-lg shadow-accent/25"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
