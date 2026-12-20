import type { Metadata } from "next";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://seedtimedasma.vercel.app";

export const SITE_NAME = "Seedtime & Harvest Church International";

export const OG_PAGE_PRESETS = {
  home: {
    title: "Seedtime & Harvest Church International",
    eyebrow: "Dasmariñas, Cavite · Sunday Worship 10:30 AM",
  },
  about: {
    title: "A Christ-Centered Family in Dasmariñas",
    eyebrow: "About SHCI · Values & Mission",
  },
  events: {
    title: "Weekly Gatherings & Church Schedule",
    eyebrow: "Sundays 10:30 AM · Wednesdays 7 PM · Fridays 6 PM",
  },
  livestream: {
    title: "Watch Online & Recent Pulpit Messages",
    eyebrow: "SHCI Online Sanctuary · Sundays 10:30 AM PHT",
  },
  giving: {
    title: "Give With a Grateful Heart",
    eyebrow: "GCash · Maya · In-Person Worship",
  },
  connect: {
    title: "Plan Your Sunday Visit",
    eyebrow: "San Nicolas II, Dasmariñas · OpenStreetMap Directions",
  },
  workshops: {
    title: "Play to Glorify, Not Just Perform",
    eyebrow: "Guitar · Piano · Bass · Drums",
  },
  piano: {
    title: "Interactive Piano Scale Assessment",
    eyebrow: "SHCI Worship Conservatory",
  },
  admin: {
    title: "SHCI Admin Studio",
    eyebrow: "Church Content & Submissions Portal",
  },
} as const;

export type OgPageKey = keyof typeof OG_PAGE_PRESETS;

const PATH_TO_OG_KEY: Record<string, OgPageKey> = {
  "/": "home",
  "/about": "about",
  "/events": "events",
  "/livestream": "livestream",
  "/giving": "giving",
  "/connect": "connect",
  "/workshops": "workshops",
  "/piano-exercise-one": "piano",
  "/admin": "admin",
};

export function resolveOgPageKey(rawKey: string | null | undefined): OgPageKey {
  if (rawKey && rawKey in OG_PAGE_PRESETS) {
    return rawKey as OgPageKey;
  }
  return "home";
}

export function buildOgImageUrl(input?: {
  page?: OgPageKey;
  title?: string;
  eyebrow?: string;
}): string {
  const key = input?.page ?? "home";
  return `/api/og?page=${key}`;
}

interface BuildPageMetadataInput {
  title: string;
  description: string;
  path: string;
  eyebrow?: string;
  ogTitle?: string;
  ogPage?: OgPageKey;
  keywords?: string[];
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  ogTitle,
  ogPage,
  keywords,
  noIndex = false,
}: BuildPageMetadataInput): Metadata {
  const key = ogPage ?? PATH_TO_OG_KEY[path] ?? "home";
  const displayTitle = ogTitle || title;
  const ogImage = buildOgImageUrl({ page: key });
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
