import AboutView from "@/components/views/AboutView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Us & Core Values",
  ogTitle: "A Christ-Centered Family in Dasmariñas",
  eyebrow: "About SHCI · Values & Mission",
  description:
    "Discover the mission, five biblical core values, and G12 discipleship community of Seedtime & Harvest Church International in Dasmariñas, Cavite.",
  path: "/about",
});

export default function AboutPage() {
  return <AboutView />;
}
