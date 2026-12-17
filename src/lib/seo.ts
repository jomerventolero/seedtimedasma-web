import type { Metadata } from "next";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://seedtimedasma.vercel.app";

export const SITE_NAME = "Seedtime & Harvest Church International";

interface BuildPageMetadataInput {
  title: string;
  description: string;
  path: string;
  eyebrow?: string;
  ogTitle?: string;
  keywords?: string[];
  noIndex?: boolean;
}

export function buildOgImageUrl({
  title,
  eyebrow = "Seedtime & Harvest Church International",
}: {
  title: string;
  eyebrow?: string;
}): string {
  const params = new URLSearchParams({
    title,
    eyebrow,
  });
  return `/api/og?${params.toString()}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  eyebrow = "Dasmariñas, Cavite",
  ogTitle,
  keywords,
  noIndex = false,
}: BuildPageMetadataInput): Metadata {
  const displayTitle = ogTitle || title;
  const ogImage = buildOgImageUrl({ title: displayTitle, eyebrow });
  const canonicalUrl = path === "/" ? "/" : path;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
          },
        }
      : {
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
    openGraph: {
      title: displayTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: "en_PH",
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${displayTitle} — ${SITE_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: displayTitle,
      description,
      images: [ogImage],
    },
  };
}
