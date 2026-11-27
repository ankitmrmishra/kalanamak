"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Leaf,
  Quote,
  Sparkles,
  Star,
} from "lucide-react";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    quote:
      "Kalanamak rice has transformed the way I cook. Its nutty aroma and delicate grain remind me of the richness of ancient culinary traditions. A must-have for every gourmet kitchen.",
    name: "Emily Carter",
    title: "Executive Chef & Culinary Author",
    location: "New Delhi",
  },
  {
    quote:
      "I have never tasted rice as fragrant and comforting as authentic Siddharthnagar Kalanamak. Opening the pouch alone fills the kitchen with heirloom warmth.",
    name: "James Nguyen",
    title: "Food Chronicler & Home Chef",
    location: "Bengaluru",
  },
  {
    quote:
      "As a nutritionist, I love recommending Kalanamak for its lower glycemic response and naturally high iron and zinc profile—without sacrificing flavor.",
    name: "Sophia Martinez",
    title: "Clinical Nutritionist",
    location: "Mumbai",
  },
  {
    quote:
      "Each grain cooks light, fluffy, and deeply aromatic. It turns an everyday dal-chawal meal into something genuinely memorable.",
    name: "Akira Tanaka",
    title: "Culinary Critic",
    location: "Tokyo",
  },
  {
    quote:
      "Truly the 'scented black pearl' of India. The 10kg burlap sack arrived sealed and pristine—our family won't switch back to regular basmati.",
    name: "Liam O'Connor",
    title: "World Cuisine Enthusiast",
    location: "London",
  },
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);

  useEffect(() => {
    if (!isAutoplay) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isAutoplay]);

  const handlePrev = () => {
    setIsAutoplay(false);
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const handleNext = () => {
    setIsAutoplay(false);
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const active = testimonials[activeIndex];

  return (
    <section
      id="testimonials"
      className="relative py-16 sm:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Verified Kitchens</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] text-primary leading-[1.08]">
            Loved by Chefs &{" "}
            <span className="font-serif italic font-normal text-accent">
              Home Cooks
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base md:text-lg text-muted-foreground">
            Over 1,300+ five-star harvests delivered directly from Siddharthnagar
            to discerning dining tables.
          </p>
        </motion.div>

        {/* Carousel Card */}
        <div
          className="max-w-4xl mx-auto"
          onMouseEnter={() => setIsAutoplay(false)}
          onMouseLeave={() => setIsAutoplay(true)}
        >
          <div className="relative rounded-3xl border border-border bg-card p-6 sm:p-10 md:p-12 shadow-[0_20px_50px_-15px_rgba(23,23,18,0.08)]">
            <Quote className="w-10 h-10 text-accent/25 mb-6" />

            <div className="min-h-[160px] sm:min-h-[140px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full"
                >
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-accent text-accent"
                      />
                    ))}
                  </div>
                  <p className="font-serif text-xl sm:text-2xl md:text-[26px] text-foreground leading-snug">
                    &ldquo;{active.quote}&rdquo;
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer Metadata + Controls */}
            <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/10 border border-accent/25 text-accent">
                  <Leaf className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display text-sm sm:text-base font-bold text-primary">
                    {active.name}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    {active.title} •{" "}
                    <span className="font-mono text-accent">
                      {active.location}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3">
                <div className="flex items-center gap-1.5">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => {
                        setActiveIndex(index);
                        setIsAutoplay(false);
                      }}
                      aria-label={`View testimonial ${index + 1}`}
                      className={cn(
                        "h-2 rounded-full transition-all duration-300",
                        activeIndex === index
                          ? "w-7 bg-accent"
                          : "w-2 bg-border hover:bg-muted-foreground/50"
                      )}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-1.5 ml-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous testimonial"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background hover:border-accent hover:text-accent transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next testimonial"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background hover:border-accent hover:text-accent transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
