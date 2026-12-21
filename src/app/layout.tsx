import type { Metadata } from "next";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { SiteChrome } from "@/components/SiteChrome";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { ChurchJsonLd } from "@/components/seo/ChurchJsonLd";
import { buildOgImageUrl, SITE_NAME, SITE_URL } from "@/lib/seo";

const cormorant = localFont({
  variable: "--font-cormorant",
  display: "swap",
  src: [
    {
      path: "./fonts/CormorantGaramond-Roman.woff2",
      weight: "400 700",
      style: "normal",
    },
    {
      path: "./fonts/CormorantGaramond-Italic.woff2",
      weight: "400 700",
      style: "italic",
    },
  ],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const DEFAULT_DESCRIPTION =
  "Welcome home! At Seedtime & Harvest Church International (SHCI), we are a Christ-centered, Spirit-filled, and Bible-believing church in Dasmariñas, Cavite. Join us every Sunday at 10:00 AM.";

const DEFAULT_OG_IMAGE = buildOgImageUrl({
  title: SITE_NAME,
  eyebrow: "Dasmariñas, Cavite · Sunday Worship 10:00 AM",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Seedtime & Harvest Church International | Dasmariñas, Cavite",
    template: "%s | Seedtime & Harvest Church International",
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    "Seedtime and Harvest Church International",
    "SHCI Dasmariñas",
    "Born Again Christian church Dasmariñas Cavite",
    "Christian church San Nicolas II Dasmariñas",
    "Sunday worship service Cavite",
    "Youth LAUD Dasmariñas",
    "G12 church Cavite",
    "Church music workshops Dasmariñas",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/logo/shci-logo.png", type: "image/png" },
    ],
    apple: [{ url: "/logo/shci-logo.png", type: "image/png" }],
  },
  openGraph: {
    title: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    url: "/",
    siteName: SITE_NAME,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Seedtime & Harvest Church International — Making Jesus Known, One Life at a Time",
      },
    ],
    locale: "en_PH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen bg-[#FAF7F2] font-sans text-[#171411] antialiased selection:bg-[#C86A2B]/20 selection:text-[#171411]">
        <ChurchJsonLd />
        <SmoothScrollProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#C86A2B] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
          >
            Skip to content
          </a>
          <SiteChrome>{children}</SiteChrome>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
