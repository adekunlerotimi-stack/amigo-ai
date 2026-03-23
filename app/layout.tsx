import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Free AI Growth Audit for Shopify Brands — 5 Beta Spots | AMIGO AI",
  description:
    "We analyze your last 90 days of Shopify sales data, find what's slowing growth, build your custom roadmap — and manage your Meta + TikTok ads for 30 days. Only 5 brands accepted.",
  openGraph: {
    title: "Free AI Growth Audit for Shopify Brands — 5 Beta Spots | AMIGO AI",
    description:
      "Turn your last 90 days of Shopify data into a clear growth roadmap. Free for 5 beta brands.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
