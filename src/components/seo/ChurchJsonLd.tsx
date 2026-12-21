import React from "react";
import { CHURCH_INFO } from "@/lib/church-data";
import { SITE_URL } from "@/lib/seo";

export function ChurchJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Church",
    name: CHURCH_INFO.name,
    alternateName: "SHCI Dasmariñas",
    description: CHURCH_INFO.welcomeDescription,
    url: SITE_URL,
    logo: `${SITE_URL}/logo/shci-logo.png`,
    image: `${SITE_URL}/api/og`,
    email: CHURCH_INFO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${CHURCH_INFO.addressLine1}, Brgy. San Nicolas II`,
      addressLocality: "Dasmariñas",
      addressRegion: "Cavite",
      postalCode: "4114",
      addressCountry: "PH",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 14.3162976,
      longitude: 120.9683693,
    },
    sameAs: [
      CHURCH_INFO.socials.facebook,
      CHURCH_INFO.socials.instagram,
      CHURCH_INFO.socials.youtube,
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "10:00",
        closes: "12:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Wednesday",
        opens: "19:00",
        closes: "21:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Friday",
        opens: "18:00",
        closes: "20:30",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
