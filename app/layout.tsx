import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileCTA from "@/components/layout/MobileCTA";
import { siteConfig } from "@/data/siteConfig";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${siteConfig.businessName} | Nail studio & beauty`,
  description:
    "Manicure, ricostruzione gel e nail art a cura di professioniste. Prenota il tuo appuntamento su WhatsApp in pochi secondi.",
  keywords: [
    "estetista",
    "nail salon",
    "manicure",
    "ricostruzione unghie",
    "nail art",
    "semipermanente",
  ],
  openGraph: {
    title: `${siteConfig.businessName} | Nail studio & beauty`,
    description:
      "Manicure, ricostruzione gel e nail art. Prenota su WhatsApp in pochi secondi.",
    type: "website",
    locale: "it_IT",
  },
};

export const viewport: Viewport = {
  themeColor: "#6E3B47",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans">
        <Header />
        <main className="pb-20 md:pb-0">{children}</main>
        <Footer />
        <MobileCTA />
      </body>
    </html>
  );
}
