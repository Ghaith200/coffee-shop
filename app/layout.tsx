import type { Metadata } from "next";
import { Cormorant_Garamond, Dancing_Script, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SITE_URL } from "./lib/seo";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const script = Dancing_Script({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-script",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Caffino — Specialty Coffee, Roastery & Artisan Bakery",
  description:
    "Small-batch single-origin espresso, slow-steeped cold brew, and warm viennoiserie baked every morning at Caffino.",
  applicationName: "Caffino",
  keywords: ["Caffino", "specialty coffee", "coffee shop", "roastery", "espresso", "bakery", "cold brew"],
  icons: { icon: "/icon.png", apple: "/icon.png" },
  openGraph: {
    type: "website",
    title: "Caffino — Specialty Coffee, Roastery & Artisan Bakery",
    description:
      "Small-batch single-origin espresso, slow-steeped cold brew, and warm viennoiserie baked every morning at Caffino.",
    siteName: "Caffino",
    locale: "en_US",
    url: SITE_URL,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Caffino Specialty Coffee & Roastery" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Caffino — Specialty Coffee, Roastery & Artisan Bakery",
    description:
      "Small-batch single-origin espresso, slow-steeped cold brew, and warm viennoiserie baked every morning at Caffino.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      dir="ltr"
      data-scroll-behavior="smooth"
      className={`${serif.variable} ${sans.variable} ${script.variable}`}
    >
      <body>
        <a className="skip-link" href="#page-content">
          Skip to content
        </a>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
