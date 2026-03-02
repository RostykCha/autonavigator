import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AutoNavigator.ai — Premium AI Domain For Sale",
  description:
    "AutoNavigator.ai is a premium .ai domain name available for purchase. Perfect for autonomous navigation, self-driving technology, and AI-powered routing solutions.",
  keywords: [
    "autonavigator",
    "ai domain",
    "autonomous navigation",
    "self-driving",
    "domain for sale",
    "premium domain",
  ],
  openGraph: {
    title: "AutoNavigator.ai — Premium AI Domain For Sale",
    description:
      "Acquire this premium .ai domain for your autonomous navigation or self-driving venture.",
    url: "https://autonavigator.ai",
    siteName: "AutoNavigator.ai",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "AutoNavigator.ai — Premium AI Domain For Sale",
    description:
      "Acquire this premium .ai domain for your autonomous navigation or self-driving venture.",
  },
  robots: {
    index: true,
    follow: true,
  },
  metadataBase: new URL("https://autonavigator.ai"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
