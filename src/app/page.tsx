import { HomeHero } from "@/sections/HomeHero";
import { WelcomeStory } from "@/sections/WelcomeStory";
import { GatheringsShowcase } from "@/sections/GatheringsShowcase";
import { CommunityGallery } from "@/sections/CommunityGallery";
import { NextSteps } from "@/sections/NextSteps";
import { VisitBanner } from "@/sections/VisitBanner";
import { getPublicEvents, getSiteSettings } from "@/lib/content-service";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  title: "Seedtime & Harvest Church International | Dasmariñas, Cavite",
  ogTitle: "Seedtime & Harvest Church International",
  eyebrow: "Dasmariñas, Cavite · Sunday Worship 10:30 AM",
  description:
    "Welcome home! At SHCI, we are a Christ-centered, Spirit-filled, and Bible-believing church in Dasmariñas, Cavite. Join us Sundays at 10:30 AM, Wednesdays at 7:00 PM, and Youth LAUD Fridays at 6:00 PM.",
  path: "/",
});

export default async function Home() {
  const [events, settings] = await Promise.all([
    getPublicEvents(),
    getSiteSettings(),
  ]);

  return (
    <>
      <HomeHero />
      <WelcomeStory youtubeEmbedUrl={settings.youtubeEmbedUrl} />
      <GatheringsShowcase gatherings={events} />
      <CommunityGallery />
      <NextSteps />
      <VisitBanner
        quoteText={settings.quoteText}
        quoteAuthor={settings.quoteAuthor}
      />
    </>
  );
}
