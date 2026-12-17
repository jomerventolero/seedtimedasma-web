import { GivingView } from "@/components/views/GivingView";
import { getSiteSettings } from "@/lib/content-service";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  title: "Online Giving & Generosity",
  ogTitle: "Give With a Grateful Heart",
  eyebrow: "GCash · Maya · In-Person Worship",
  description:
    "Support the ministry and community outreach of Seedtime & Harvest Church International through GCash, Maya, or in-person Sunday giving.",
  path: "/giving",
});

export default async function GivingPage() {
  const settings = await getSiteSettings();
  return (
    <GivingView
      gcashNumber={settings.gcashNumber}
      mayaNumber={settings.mayaNumber}
    />
  );
}
