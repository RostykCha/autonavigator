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
  title:
    "AutoNavigator.ai — Premium AI Domain For Sale | Autonomous Vehicle & Navigation",
  description:
    "AutoNavigator.ai is a premium .ai domain for sale. The definitive brand for autonomous vehicles, self-driving technology, AI-powered navigation, and intelligent routing. Make an offer today.",
  keywords: [
    "autonavigator.ai",
    "buy autonavigator.ai",
    "premium ai domain for sale",
    "autonomous vehicle domain",
    "self-driving domain name",
    "ai navigation domain",
    "premium domain name",
    "ai domain for sale",
    "autonomous driving brand",
    "robotaxi domain",
    "ADAS domain",
    "fleet management domain",
    ".ai domain name",
  ],
  openGraph: {
    title: "AutoNavigator.ai — Premium AI Domain For Sale",
    description:
      "Own the defining brand in autonomous navigation. AutoNavigator.ai is available now — a premium .ai domain for self-driving technology, AI routing, and intelligent mobility.",
    url: "https://autonavigator.ai",
    siteName: "AutoNavigator.ai",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "AutoNavigator.ai — Premium AI Domain For Sale",
    description:
      "Own the defining brand in autonomous navigation. Premium .ai domain available for self-driving technology, AI routing, and intelligent mobility.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/logo.svg",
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
