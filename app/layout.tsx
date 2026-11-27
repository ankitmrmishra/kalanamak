import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  Inter,
  Instrument_Serif,
  JetBrains_Mono,
  Mukta,
} from "next/font/google";
import "./globals.css";

import Footer from "@/components/Footer";
import { Toaster } from "@/components/ui/sonner";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

const mukta = Mukta({
  subsets: ["devanagari", "latin"],
  weight: ["600", "700"],
  variable: "--font-devanagari",
});

export const metadata: Metadata = {
  title: "Kalanamak Rice - Ancient Aroma, Modern Cultivation",
  description:
    "Discover the exquisite Kalanamak rice, a heritage variety from Uttar Pradesh. Learn about its unique aroma, cultivation methods, and the efforts to preserve this ancient grain.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kalanamak.vercel.app/",
    title: "Kalanamak Rice - Ancient Aroma, Modern Cultivation",
    description:
      "Discover the exquisite Kalanamak rice, a heritage variety from Uttar Pradesh. Learn about its unique aroma, cultivation methods, and the efforts to preserve this ancient grain.",
    images: [
      {
        url: "https://kalanamak.vercel.app/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Kalanamak Rice Fields",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kalanamak Rice - Ancient Aroma, Modern Cultivation",
    description:
      "Discover the exquisite Kalanamak rice, a heritage variety from Uttar Pradesh. Learn about its unique aroma, cultivation methods, and the efforts to preserve this ancient grain.",
    images: ["https://kalanamak.vercel.app/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${plusJakarta.variable} ${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} ${mukta.variable} font-sans antialiased bg-background text-foreground`}
      >
        <div className="flex flex-col min-h-screen">
          <main className="flex-grow">
            {children}
            <Toaster richColors position="bottom-right" />
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
