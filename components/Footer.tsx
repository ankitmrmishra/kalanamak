"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Facebook, Instagram, Twitter, Wheat, ArrowRight } from "lucide-react";
import { toast } from "sonner";

const Footer = () => {
  const pathname = usePathname();
  const noFooterRoutes = ["/signup", "/login"];
  const hideFooter = noFooterRoutes.includes(pathname);
  return <div>{!hideFooter && <FooterComponent />}</div>;
};

export default Footer;

export function FooterComponent() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success("Subscribed to Harvest Updates!", {
      description: `Use code PEARL20 at checkout for 20% off your first bag.`,
    });
    setEmail("");
  };

  return (
    <footer className="bg-primary text-primary-foreground border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-background text-primary">
                <Wheat className="w-5 h-5" />
                <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-accent" />
              </span>
              <span className="font-devanagari text-3xl font-bold tracking-tight">
                कालानमक
              </span>
            </Link>
            <p className="text-sm text-primary-foreground/75 leading-relaxed">
              Authentic GI-tagged Kalanamak rice from Siddharthnagar—ethically
              harvested, naturally aromatic, and delivered farm-direct.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-accent mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Bag Mockups", href: "/#bags-showcase" },
                { label: "Rice Collection", href: "/#products" },
                { label: "Origin Story", href: "/#story" },
                { label: "Customer Reviews", href: "/#testimonials" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-primary-foreground/75 hover:text-accent transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-accent mb-4">
              Contact
            </h3>
            <ul className="space-y-2.5 text-sm text-primary-foreground/75">
              <li>Email: info@kalanamak.com</li>
              <li>Phone: +91 123 456 7890</li>
              <li>Siddharthnagar, Uttar Pradesh, India</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-accent mb-4">
              Harvest Dispatch
            </h3>
            <p className="text-xs text-primary-foreground/70 mb-3">
              Get fresh-batch alerts and private sale codes.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2.5">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-2.5 text-sm rounded-full bg-white/10 border border-white/15 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-1 focus:ring-accent"
              />
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-4 py-2.5 rounded-full text-sm font-semibold hover:bg-accent/90 transition-colors"
              >
                Subscribe
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs font-mono text-primary-foreground/65">
              © {new Date().getFullYear()} Kalanamak Heritage Grains. All rights
              reserved.
            </p>
            <div className="flex items-center gap-5">
              <Link
                href="#"
                className="text-primary-foreground/70 hover:text-accent transition-colors"
              >
                <Facebook className="h-4 w-4" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link
                href="#"
                className="text-primary-foreground/70 hover:text-accent transition-colors"
              >
                <Instagram className="h-4 w-4" />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link
                href="#"
                className="text-primary-foreground/70 hover:text-accent transition-colors"
              >
                <Twitter className="h-4 w-4" />
                <span className="sr-only">Twitter</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
