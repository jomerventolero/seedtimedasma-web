import { WorkshopsView } from "@/components/views/WorkshopsView";
import { getPublicWorkshops } from "@/lib/content-service";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  title: "Worship Music Workshops",
  ogTitle: "Play to Glorify, Not Just Perform",
  eyebrow: "Guitar · Piano · Bass · Drums",
  description:
    "Develop your musical gifts in guitar, piano, bass, and drums with a heart for worship ministry at Seedtime & Harvest Church International in Dasmariñas.",
  path: "/workshops",
});

export default async function WorkshopPage() {
  const workshops = await getPublicWorkshops();
  return <WorkshopsView workshops={workshops} />;
}
