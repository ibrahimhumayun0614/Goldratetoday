import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { CANONICAL_URL, PAGE_PATH, SITE_NAME, SITE_URL } from "@/lib/constants";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});

export const viewport: Viewport = {
  themeColor: "#FAFAF9",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Gold Rate Today in UAE | Live Dubai 24K, 22K, 21K & 18K",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Check today's gold rate in UAE and Dubai. View updated 24K, 22K, 21K and 18K gold prices in AED per gram, tola and ounce.",
  keywords: [
    "Gold Rate Today",
    "Gold Price Today",
    "Gold Rate Today UAE",
    "Gold Rate Today Dubai",
    "Dubai Gold Rate Today",
    "22K Gold Rate Today",
    "24K Gold Rate Today",
    "Gold Price Per Gram UAE",
    "Gold Price in Dubai",
    "1 Tola Gold Price in Dubai",
    "Abu Dhabi gold rate today",
    "Sharjah gold rate today",
    "Ajman gold rate today",
    "gold rate in UAE per gram",
    "gold rate in Dubai today in Indian rupees",
    "18k gold rate today in UAE",
  ],
  authors: [{ name: SITE_NAME }],
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    type: "website",
    url: CANONICAL_URL,
    title: "Gold Rate Today in UAE | Live Dubai 24K, 22K, 21K & 18K",
    description:
      "Check today's gold rate in UAE and Dubai. View updated 24K, 22K, 21K and 18K gold prices in AED per gram, tola and ounce.",
    siteName: SITE_NAME,
    locale: "en_AE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gold Rate Today in UAE | Live Dubai 24K, 22K, 21K & 18K",
    description:
      "Live indicative 24K, 22K, 21K and 18K gold rates in AED for Dubai and the UAE.",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  other: {
    "application-name": SITE_NAME,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={manrope.variable}>
      <head>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-MQ3GNQ6D"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});`}
        </Script>
      </head>
      <body className="min-h-screen font-sans">
        <a
          href={`${PAGE_PATH}#main`}
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:border focus:border-line focus:bg-surface-card focus:px-3 focus:py-2 focus:shadow-soft"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
