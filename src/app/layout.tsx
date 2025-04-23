import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Seedtime & Harvest Church International",
  description: "Welcome home! At SHCI, we are a Christ-centered, Spirit-filled, and Bible-believing community of believers in Dasmariñas, Cavite. As a Born Again Christian church, our mission is clear: to share the Gospel, strengthen faith, and transform lives through the love and power of Jesus Christ.",
  openGraph: {
    title: "Seedtime & Harvest Church International",
    description: "Welcome home! At SHCI, we are a Christ-centered, Spirit-filled, and Bible-believing community of believers in Dasmariñas, Cavite.",
    url: "https://seedtimedasma.vercel.app",
    siteName: "SHCI",
    images: [
      {
        url: "/images/og-image.jpg", // Make sure to save the image in your public folder
        width: 1200,
        height: 630,
        alt: "Every decision we make, no matter how small, has the potential to change the course of our lives - Pastor Dhing Sarte",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Seedtime & Harvest Church International",
    description: "Welcome home! At SHCI, we are a Christ-centered, Spirit-filled, and Bible-believing community in Dasmariñas, Cavite.",
    images: ["/images/2.jpg"],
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
