import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Milli De OHara | 555OFFCAM",
  description: "Photography portfolio showcasing film, BTS, nightlife, fashion, and campaigns. Capturing the moments you don't see through the big lens.",
  keywords: ["photography", "videography", "fashion", "nightlife", "BTS", "behind the scenes", "events", "campaigns"],
  authors: [{ name: "Milli De OHara" }],
  openGraph: {
    title: "Milli De OHara | 555OFFCAM",
    description: "Photography portfolio showcasing film, BTS, nightlife, fashion, and campaigns.",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "Milli De OHara | 555OFFCAM",
    description: "Photography portfolio showcasing film, BTS, nightlife, fashion, and campaigns.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
