"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Award, Compass, Droplets, Sparkles } from "lucide-react";
import Buddha from "../public/assets/rb_2147981190.png";

const HERITAGE_FACTS = [
  {
    icon: Compass,
    title: "Kapilvastu Origins",
    detail: "Documented by Chinese monk Fa-Hsein in the 5th century BCE.",
  },
  {
    icon: Award,
    title: "GI-Protected Belt",
    detail: "Authentic aroma thrives only in Siddharthnagar's Terai soil.",
  },
  {
    icon: Droplets,
    title: "Rich Micronutrients",
    detail: "Naturally higher iron, zinc, and beta-carotene than white rice.",
  },
];

const Story = () => {
  return (
    <section
      id="story"
      className="relative py-16 sm:py-24 overflow-hidden border-t border-border/70 bg-secondary/30"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>2,500 Years of Living Heritage</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] text-primary leading-[1.08]">
            The{" "}
            <span className="font-serif italic font-normal text-accent">
              Scented Black Pearl
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
            Kalanamak rice, cherished across North India as &ldquo;the scented
            black pearl,&rdquo; is an ancient heirloom variety rooted in the
            fertile Terai plains of Siddharthnagar and Gorakhpur, Uttar Pradesh.
          </p>
        </motion.div>

        {/* Story Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-5"
          >
            <span className="inline-block font-mono text-xs font-semibold uppercase tracking-widest text-accent">
              The Origin Story
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-primary">
              A Sacred Gift Passed Through Generations
            </h3>
            <p className="text-base text-muted-foreground leading-relaxed">
              Closely tied to the Buddhist era, Kalanamak rice is celebrated in
              local chronicle as a blessing from Gautama Buddha himself. After
              attaining enlightenment, he gifted villagers of Kapilvastu these
              black-husked grains, promising an unmistakable fragrance whenever
              sown in their marshy native soil.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              The grains cook into tender, medium-slender pearls that fill the
              kitchen with an earthy, nutty aroma richer and deeper than
              ordinary basmati—a sensory signature impossible to replicate
              outside the Terai belt.
            </p>

            {/* 3 Heritage Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              {HERITAGE_FACTS.map((fact) => (
                <div
                  key={fact.title}
                  className="rounded-2xl border border-border bg-card p-4 shadow-sm"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent/10 text-accent mb-3">
                    <fact.icon className="w-4 h-4" />
                  </span>
                  <h4 className="font-display text-sm font-bold text-foreground">
                    {fact.title}
                  </h4>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                    {fact.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Artwork Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-md rounded-[2rem] border border-border bg-card p-6 sm:p-8 shadow-lg">
              <div className="absolute -top-3 left-6 rounded-full bg-accent px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-accent-foreground">
                Kapilvastu Chronicle
              </div>
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-secondary/40">
                <Image
                  src={Buddha}
                  alt="Buddhist Heritage of Kalanamak Rice"
                  fill
                  className="object-contain p-4"
                />
              </div>
              <p className="mt-4 text-center font-serif italic text-base text-muted-foreground">
                &ldquo;This rice will carry a fragrance that always reminds
                people of peace and purity.&rdquo;
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Story;
