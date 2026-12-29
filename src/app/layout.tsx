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

export const metadata: Metadata = {
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined,
  title: { default: "Team Raagyatra | A Journey Through Music", template: "%s | Team Raagyatra" },
  description: "Meet Team Raagyatra, explore our music and performances, and bring a live musical experience to your event.",
  openGraph: { title: "Team Raagyatra | A Journey Through Music", description: "A collective of artists creating live musical experiences.", type: "website", siteName: "Team Raagyatra" },
  twitter: { card: "summary_large_image", title: "Team Raagyatra | A Journey Through Music", description: "A collective of artists creating live musical experiences." },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${display.variable} ${sans.variable}`}><LenisProvider><Header /><main>{children}</main><Footer /><a className="floating-wa" href={getWhatsAppUrl()} target="_blank" rel="noreferrer" aria-label="Contact Team Raagyatra on WhatsApp"><MessageCircle size={22} strokeWidth={1.8} /></a></LenisProvider></body></html>;
}




