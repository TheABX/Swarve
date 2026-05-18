import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Swarve — AI Fashion, Personalized",
  description:
    "Swarve uses AI to understand your unique style and curate outfits, trends, and looks tailored to you. Join the waitlist.",
  keywords: ["AI fashion", "style assistant", "outfit curator", "fashion AI", "Swarve"],
  authors: [{ name: "Swarve" }],
  openGraph: {
    title: "Swarve — AI Fashion, Personalized",
    description:
      "Your AI-powered personal stylist. Discover outfits, trends, and looks crafted around your unique taste.",
    url: "https://swarve.ai",
    siteName: "Swarve",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Swarve — AI Fashion, Personalized",
    description:
      "Your AI-powered personal stylist. Join the waitlist and be the first to experience fashion intelligence.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
