import { LivestreamView } from "@/components/views/LivestreamView";
import { getPublicPulpitMessages, getSiteSettings } from "@/lib/content-service";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  title: "Watch Online & Pulpit Messages",
  ogTitle: "Watch Online & Recent Pulpit Messages",
  eyebrow: "SHCI Online Sanctuary · Sundays 10:30 AM PHT",
  description:
    "Watch Sunday Worship livestreams, count down to our next service, and read recent biblical reflections from the pulpit at Seedtime & Harvest Church International.",
  path: "/livestream",
});

export default async function LivestreamPage() {
  const [pulpitMessages, settings] = await Promise.all([
    getPublicPulpitMessages(),
    getSiteSettings(),
  ]);

  return (
    <LivestreamView
      pulpitMessages={pulpitMessages}
      youtubeEmbedUrl={settings.youtubeEmbedUrl}
    />
  );
}
