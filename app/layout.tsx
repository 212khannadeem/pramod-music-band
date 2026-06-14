import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cinzel, Poppins } from "next/font/google";
import "./globals.css";
import { siteConfig } from "../data/siteConfig";

const cinzel = Cinzel({ subsets: ["latin"], weight: ["400", "600", "700"] });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: "Pramod Music Band | Live Music. Real Connection.",
  description:
    "Pramod Music Band delivers premium live music for weddings, corporate events, college festivals, and concerts from Bengaluru.",
  metadataBase: new URL(siteConfig.siteUrl),
  openGraph: {
    title: "Pramod Music Band",
    description: "Live Music. Real Connection. Premium concert performances from Bengaluru.",
    type: "website",
    url: siteConfig.siteUrl,
    siteName: "Pramod Music Band"
  },
  twitter: {
    card: "summary_large_image",
    title: "Pramod Music Band",
    description: "Premium live music booking for weddings, corporate events, and festivals.",
    creator: "@PramodMusicBand"
  },
  icons: {
    icon: "/favicon.svg"
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${cinzel.className} ${poppins.className}`}>
      <body>
        <div className="min-h-screen bg-brand-bg text-brand-text selection:bg-brand-primary selection:text-black">
          {children}
        </div>
      </body>
    </html>
  );
}
