"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowRight,
  Check,
  Flame,
  ShoppingBag,
  Sparkles,
  Star,
} from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { PRODUCTS_CATALOG, ProductItem } from "@/lib/products";
import { useCartStore } from "@/store/cart-store";
import { cn } from "@/lib/utils";

const Products = () => {
  return (
    <section id="products" className="relative py-16 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 border border-accent/25 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curated Harvest Collection</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] text-primary leading-[1.08]">
            Find the Perfect Pack for{" "}
            <span className="font-serif italic font-normal text-accent">
              Every Kitchen
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base md:text-lg text-muted-foreground">
            Every pack is milled in small batches, GI-verified in Siddharthnagar,
            and currently eligible for <span className="font-mono font-semibold text-accent">20% off</span> with code{" "}
            <span className="font-mono font-semibold text-foreground">PEARL20</span>.
          </p>
        </motion.div>

        {/* Responsive Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {PRODUCTS_CATALOG.map((product, index) => (
            <ProductsCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

interface ProductsCardProps {
  product: ProductItem;
  index: number;
}

export const ProductsCard: React.FC<ProductsCardProps> = ({
  product,
  index,
}) => {
  const { addItem, setCartOpen } = useCartStore();
  const isFeatured = Boolean(product.isFeatured);
  const savingsPercent = Math.round(
    ((product.compareAtPrice - product.price) / product.compareAtPrice) * 100
  );

  const handleAdd = () => {
    addItem(product, 1);
    setCartOpen(true);
    toast.success(`${product.shortTitle} added to bag`, {
      description: `₹${product.price.toLocaleString("en-IN")} • Free shipping over ₹999`,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      className="h-full"
    >
      <Card
        className={cn(
          "group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl transition-all duration-300",
          isFeatured
            ? "bg-primary text-primary-foreground border-2 border-accent shadow-[0_24px_60px_-15px_rgba(230,72,51,0.3)]"
            : "bg-card text-foreground border border-border hover:border-accent/60 hover:shadow-xl"
        )}
      >
        {/* Top Tomato Red Ribbon */}
        <div className="flex items-center justify-between px-5 pt-5 pb-0">
          {product.badge ? (
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider",
                isFeatured
                  ? "bg-accent text-accent-foreground"
                  : "bg-accent/10 text-accent border border-accent/25"
              )}
            >
              {isFeatured && <Flame className="w-3 h-3" />}
              {product.badge}
            </span>
          ) : (
            <span />
          )}
          <span
            className={cn(
              "rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold",
              isFeatured
                ? "bg-white/15 text-white"
                : "bg-secondary text-secondary-foreground"
            )}
          >
            {product.weight}
          </span>
        </div>

        <CardHeader className="px-5 pt-4 pb-2">
          {/* Studio Image Container */}
          <div
            className={cn(
              "relative mx-auto w-full aspect-[4/3] rounded-2xl overflow-hidden flex items-center justify-center p-4 mb-4 transition-colors",
              isFeatured
                ? "bg-white/5 border border-white/10"
                : "bg-secondary/55 border border-border/60"
            )}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <Image
              src={product.image}
              alt={product.title}
              fill
              className="object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-105 drop-shadow-[0_14px_20px_rgba(0,0,0,0.18)]"
            />
            <span className="absolute bottom-2.5 right-2.5 rounded-full bg-accent text-accent-foreground px-2 py-0.5 font-mono text-[10px] font-bold shadow-sm">
              -{savingsPercent}%
            </span>
          </div>

          {/* Rating & Servings */}
          <div className="flex items-center justify-between text-xs mb-1.5">
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-accent text-accent" />
              <span className="font-mono font-semibold">{product.rating}</span>
              <span
                className={cn(
                  "text-[11px]",
                  isFeatured ? "text-primary-foreground/70" : "text-muted-foreground"
                )}
              >
                ({product.reviews})
              </span>
            </div>
            <span
              className={cn(
                "font-mono text-[11px]",
                isFeatured ? "text-primary-foreground/75" : "text-muted-foreground"
              )}
            >
              {product.servings}
            </span>
          </div>

          <CardTitle className="font-display text-xl font-bold tracking-tight leading-snug">
            {product.shortTitle}
          </CardTitle>
        </CardHeader>

        <CardContent className="flex flex-1 flex-col justify-between gap-5 px-5 pb-5">
          <div className="space-y-4">
            <p
              className={cn(
                "text-sm leading-relaxed",
                isFeatured ? "text-primary-foreground/80" : "text-muted-foreground"
              )}
            >
              {product.description}
            </p>

            <ul className="space-y-2">
              {product.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-xs">
                  <span
                    className={cn(
                      "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full",
                      isFeatured
                        ? "bg-accent text-accent-foreground"
                        : "bg-accent/15 text-accent"
                    )}
                  >
                    <Check className="w-2.5 h-2.5" />
                  </span>
                  <span
                    className={cn(
                      "leading-snug",
                      isFeatured ? "text-primary-foreground/90" : "text-foreground/90"
                    )}
                  >
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Price & Shop Now CTA */}
          <div
            className={cn(
              "pt-4 border-t flex items-center justify-between gap-3",
              isFeatured ? "border-white/15" : "border-border"
            )}
          >
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-mono text-2xl font-bold tracking-tight">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>
                <span
                  className={cn(
                    "font-mono text-xs line-through",
                    isFeatured
                      ? "text-primary-foreground/55"
                      : "text-muted-foreground"
                  )}
                >
                  ₹{product.compareAtPrice.toLocaleString("en-IN")}
                </span>
              </div>
              <div
                className={cn(
                  "text-[10px] font-mono uppercase tracking-wider",
                  isFeatured ? "text-accent" : "text-muted-foreground"
                )}
              >
                Incl. all taxes
              </div>
            </div>

            <Button
              type="button"
              onClick={handleAdd}
              className={cn(
                "group/btn rounded-full px-5 h-11 text-xs font-semibold transition-all duration-300",
                isFeatured
                  ? "bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg shadow-accent/30"
                  : "bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Shop Now
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default Products;
