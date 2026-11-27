"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";
import {
  ArrowRight,
  Menu,
  ShoppingBag,
  Sparkles,
  Wheat,
  X,
} from "lucide-react";
import { Button } from "./ui/button";
import SalesBanner from "./SalesBanner";
import { useCartStore } from "@/store/cart-store";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Bags", href: "#bags-showcase" },
  { label: "Collection", href: "#products" },
  { label: "Story", href: "#story" },
  { label: "Reviews", href: "#testimonials" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [activeNav, setActiveNav] = useState<string>("#bags-showcase");
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();

  const { items, setCartOpen, setSalesPopupOpen } = useCartStore();
  const totalCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  const handleNavClick = (href: string) => {
    setActiveNav(href);
    setIsOpen(false);
    const id = href.replace("#", "");
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="sticky top-0 z-50 w-full">
      <SalesBanner />

      <motion.header
        initial={{ y: -12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "w-full transition-all duration-300 border-b",
          scrolled
            ? "bg-background/85 backdrop-blur-xl border-border/80 shadow-[0_8px_30px_rgb(23,23,18,0.06)] py-2.5"
            : "bg-background/70 backdrop-blur-md border-transparent py-3.5"
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Left: Brand Mark */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 shrink-0 focus:outline-none"
          >
            <motion.span
              whileHover={{ rotate: -8, scale: 1.06 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm"
            >
              <Wheat className="w-5 h-5" />
              <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-accent ring-2 ring-background" />
            </motion.span>
            <div className="flex flex-col leading-none">
              <span className="font-devanagari text-2xl sm:text-[26px] font-bold tracking-tight text-primary">
                कालानमक
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground hidden sm:block">
                Siddharthnagar GI
              </span>
            </div>
          </Link>

          {/* Center: Framer-Style Floating Pill Navigation (Desktop) */}
          <nav
            aria-label="Primary Navigation"
            onMouseLeave={() => setHoveredNav(null)}
            className="hidden lg:flex items-center gap-1 rounded-full bg-card/90 backdrop-blur-xl border border-border/80 px-2 py-1.5 shadow-[0_4px_20px_rgba(23,23,18,0.05)]"
          >
            {NAV_LINKS.map((item) => {
              const isHighlighted =
                hoveredNav === item.href ||
                (hoveredNav === null && activeNav === item.href);

              return (
                <button
                  key={item.href}
                  type="button"
                  onMouseEnter={() => setHoveredNav(item.href)}
                  onClick={() => handleNavClick(item.href)}
                  className={cn(
                    "relative px-4 py-1.5 text-sm font-medium rounded-full transition-colors duration-200",
                    isHighlighted
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="navbar-center-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-secondary border border-border/60 shadow-sm -z-0"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {activeNav === item.href && (
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    )}
                    {item.label}
                  </span>
                </button>
              );
            })}

            <div className="mx-1 h-4 w-px bg-border" />

            <button
              type="button"
              onClick={() => setSalesPopupOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 hover:bg-accent text-accent hover:text-accent-foreground px-3.5 py-1.5 text-xs font-mono font-semibold uppercase tracking-wider transition-all duration-200"
            >
              <Sparkles className="w-3.5 h-3.5" />
              20% Off
            </button>
          </nav>

          {/* Right: Actions + Bag + Auth */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Cart / Bag Trigger */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setCartOpen(true)}
              aria-label="Open shopping bag"
              className="relative inline-flex items-center gap-2 rounded-full bg-card border border-border/90 hover:border-accent/60 px-3.5 py-2 text-sm font-medium text-foreground shadow-sm transition-colors"
            >
              <ShoppingBag className="w-4 h-4 text-foreground" />
              <span className="hidden sm:inline font-medium">Bag</span>
              <AnimatePresence mode="popLayout">
                {totalCount > 0 && (
                  <motion.span
                    key={totalCount}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 font-mono text-[11px] font-bold text-accent-foreground"
                  >
                    {totalCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Desktop Auth & Shop CTA */}
            <div className="hidden md:flex items-center gap-2">
              <Button
                variant="ghost"
                onClick={() => router.push("/login")}
                className="rounded-full text-sm font-medium text-foreground hover:bg-secondary px-4 h-9"
              >
                Login
              </Button>
              <Button
                onClick={() => handleNavClick("#products")}
                className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 px-5 h-9 text-sm font-semibold shadow-md shadow-accent/20 transition-all"
              >
                Shop Now
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full bg-card border border-border text-foreground hover:border-accent transition-colors"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="mobile-nav-drawer"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden absolute left-0 right-0 top-full bg-background/95 backdrop-blur-2xl border-b border-border shadow-2xl px-4 py-6"
          >
            <div className="mx-auto max-w-lg flex flex-col gap-2">
              {NAV_LINKS.map((item, idx) => (
                <motion.button
                  key={item.href}
                  type="button"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx }}
                  onClick={() => handleNavClick(item.href)}
                  className={cn(
                    "flex items-center justify-between w-full rounded-2xl px-4 py-3.5 text-left font-display text-lg font-semibold transition-colors",
                    activeNav === item.href
                      ? "bg-secondary text-foreground border border-border"
                      : "text-foreground/85 hover:bg-secondary/60"
                  )}
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-4 h-4 text-accent" />
                </motion.button>
              ))}

              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  setSalesPopupOpen(true);
                }}
                className="flex items-center justify-between w-full rounded-2xl px-4 py-3.5 bg-accent/10 border border-accent/30 text-accent font-semibold"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Harvest Flash Sale (20% Off)
                </span>
                <span className="font-mono text-xs uppercase bg-accent text-accent-foreground px-2 py-0.5 rounded-full">
                  View
                </span>
              </button>

              <div className="mt-3 pt-4 border-t border-border grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsOpen(false);
                    router.push("/login");
                  }}
                  className="rounded-full h-11 font-medium border-border"
                >
                  Login
                </Button>
                <Button
                  onClick={() => {
                    setIsOpen(false);
                    router.push("/signup");
                  }}
                  className="rounded-full h-11 font-semibold bg-primary text-primary-foreground"
                >
                  Sign Up
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
