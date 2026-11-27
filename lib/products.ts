import { StaticImageData } from "next/image";
import pouch1kg from "@/public/assets/PremiumKalanamakRicePouch.png";
import pouch5kg from "@/public/assets/SDR-RICE 5kg Kalanamak Pouch Mockup.png";
import sack10kg from "@/public/assets/SDR-RICE Kalanamak Burlap Sack.png";
import giftBag from "@/public/assets/ShoopinMockup.png";

export interface ProductItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  weight: string;
  servings: string;
  packaging: string;
  batch: string;
  image: StaticImageData;
  price: number;
  compareAtPrice: number;
  badge?: string;
  isFeatured?: boolean;
  rating: string;
  reviews: number;
  description: string;
  features: string[];
}

export const PRODUCTS_CATALOG: ProductItem[] = [
  {
    id: "kalanamak-1kg",
    slug: "1kg-heritage-pouch",
    title: "Kalanamak Rice — 1kg Heritage Pouch",
    shortTitle: "1kg Stand-Up Pouch",
    weight: "1 KG",
    servings: "~14 Meals",
    packaging: "Resealable Aroma-Lock Kraft Pouch",
    batch: "Batch #SN-26A",
    image: pouch1kg,
    price: 349,
    compareAtPrice: 439,
    badge: "Starter Favorite",
    rating: "4.9",
    reviews: 312,
    description:
      "Ideal for first-time tasters and boutique kitchens. Sealed immediately after low-temperature milling to lock in the signature nutty aroma.",
    features: [
      "GI-Tagged Siddharthnagar origin",
      "100% aged single-origin grain",
      "Zip-lock freshness barrier",
    ],
  },
  {
    id: "kalanamak-5kg",
    slug: "5kg-family-pouch",
    title: "Kalanamak Rice — 5kg Family Pack",
    shortTitle: "5kg Family Pouch",
    weight: "5 KG",
    servings: "~70 Meals",
    packaging: "Heavy-Duty Gusseted Pantry Pouch",
    batch: "Batch #SN-26B",
    image: pouch5kg,
    price: 1499,
    compareAtPrice: 1899,
    badge: "Most Ordered",
    isFeatured: true,
    rating: "4.9",
    reviews: 648,
    description:
      "Our signature household pack crafted for daily dining and weekend biryanis. Balanced grain length with rich iron, zinc, and antioxidants.",
    features: [
      "Best-selling family value pack",
      "Low glycemic index & naturally aromatic",
      "Farm-to-kitchen purity guarantee",
    ],
  },
  {
    id: "kalanamak-10kg",
    slug: "10kg-burlap-sack",
    title: "Kalanamak Rice — 10kg Burlap Sack",
    shortTitle: "10kg Heirloom Sack",
    weight: "10 KG",
    servings: "~140 Meals",
    packaging: "Hand-Stitched Natural Jute Burlap",
    batch: "Batch #SN-26C",
    image: sack10kg,
    price: 2799,
    compareAtPrice: 3499,
    badge: "Save 20%",
    rating: "5.0",
    reviews: 219,
    description:
      "Traditional breathable burlap sack with inner food-grade lining. Keeps grains naturally aerated for peak culinary fragrance.",
    features: [
      "Breathable artisan jute sack",
      "Maximum savings per kilogram",
      "Direct Siddharthnagar harvest",
    ],
  },
  {
    id: "kalanamak-gift",
    slug: "heritage-gift-edition",
    title: "Kalanamak Reserve — Collector Gift Bag",
    shortTitle: "Reserve Gift Edition",
    weight: "2 × 1 KG",
    servings: "~28 Meals",
    packaging: "Illustrated Kapilvastu Story Tote",
    batch: "Limited Reserve",
    image: giftBag,
    price: 799,
    compareAtPrice: 999,
    badge: "Limited Edition",
    rating: "4.9",
    reviews: 124,
    description:
      "Presented in our Kapilvastu chronicle keepsake tote featuring the ancient legend of Lord Buddha's scented grain blessing.",
    features: [
      "Includes Kapilvastu origin booklet",
      "Curated festive & chef gifting",
      "Hand-selected extra-long grains",
    ],
  },
];

export const PROMO_CODE = "PEARL20";
export const PROMO_DISCOUNT_PERCENT = 20;
export const FREE_SHIPPING_THRESHOLD = 999;
