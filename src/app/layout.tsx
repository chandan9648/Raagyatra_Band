import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import Header from "@/components/Header";
import LenisProvider from "@/components/LenisProvider";
import Footer from "@/components/Footer";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-display", display: "swap" });
const sans = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans", display: "swap" });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
const logoUrl = siteUrl ? `${siteUrl}/raag-yatra-logo.png` : "/raag-yatra-logo.png";

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: { default: "Raag Yatra Band | Live Music for Events", template: "%s | Raag Yatra Band" },
  description: "Raag Yatra Band brings live music to celebrations, cultural events, and special gatherings. Explore performances, meet the artists, and enquire via WhatsApp.",
  applicationName: "Raag Yatra Band",
  keywords: ["Raag Yatra Band", "Raag Yatra", "live music band", "live band for events", "event music", "musical performances", "band booking"],
  alternates: siteUrl ? { canonical: siteUrl } : undefined,
  openGraph: {
    title: "Raag Yatra Band | Live Music for Events",
    description: "Live music for celebrations, cultural events, and special gatherings. Meet Raag Yatra Band and enquire about a performance.",
    siteName: "Raag Yatra Band",
    type: "website",
    images: [{ url: logoUrl, width: 2136, height: 768, alt: "Raag Yatra Band — A Journey Through Music" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Raag Yatra Band | Live Music for Events",
    description: "Live music for celebrations, cultural events, and special gatherings.",
    images: [logoUrl],
  },
  robots: { index: true, follow: true },
};

const musicGroup = {
  "@context": "https://schema.org",
  "@type": "MusicGroup",
  name: "Raag Yatra Band",
  alternateName: "Raag Yatra",
  description: "A live music band for celebrations, cultural events, and special gatherings.",
  ...(siteUrl ? { url: siteUrl, logo: `${siteUrl}/raag-yatra-logo.png` } : {}),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = JSON.stringify(musicGroup).replace(/</g, "\\u003c");
  return <html lang="en"><body className={`${display.variable} ${sans.variable}`}><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} /><LenisProvider><Header /><main>{children}</main><Footer /><a className="floating-wa" href={getWhatsAppUrl()} target="_blank" rel="noreferrer" aria-label="Contact Raag Yatra Band on WhatsApp"><MessageCircle size={22} strokeWidth={1.8} /></a></LenisProvider></body></html>;
}
