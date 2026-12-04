import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import GrowthLine from "@/components/GrowthLine";
import AnimatedBackground from "@/components/AnimatedBackground";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  title: "Sthitha's Training & Placement | Train. Develop. Place.",
  description:
    "Sthitha's Training & Placement bridges the gap between learning and employment with industry-focused training, career guidance, and placement assistance. 6 years, 400+ students placed, 25+ hiring partners.",
  keywords: [
    "Sthitha Training and Placement",
    "IT training",
    "placement assistance",
    "job readiness",
    "career guidance",
    "interview preparation",
  ],
  openGraph: {
    title: "Sthitha's Training & Placement | Train. Develop. Place.",
    description:
      "Industry-focused training and career opportunities for aspiring professionals. 6 years of steady ground, 400+ careers built.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;0,9..144,900;1,9..144,400..600&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <AnimatedBackground />
        <Navbar />
        <GrowthLine />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
