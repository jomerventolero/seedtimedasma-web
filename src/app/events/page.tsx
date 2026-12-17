import { EventsView } from "@/components/views/EventsView";
import { getPublicEvents } from "@/lib/content-service";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  title: "Events & Weekly Services",
  ogTitle: "Weekly Gatherings & Church Schedule",
  eyebrow: "Sundays 10:30 AM · Wednesdays 7 PM · Fridays 6 PM",
  description:
    "Join our weekly worship services, Mid-Week Prayer & Training, Youth LAUD gatherings, and Worship Music Workshops in Dasmariñas, Cavite.",
  path: "/events",
});

export default async function EventsPage() {
  const gatherings = await getPublicEvents();
  return <EventsView gatherings={gatherings} />;
}
