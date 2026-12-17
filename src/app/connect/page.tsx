import ConnectView from "@/components/views/ConnectView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Plan a Visit & Connect",
  ogTitle: "Plan Your Sunday Visit",
  eyebrow: "San Nicolas II, Dasmariñas · OpenStreetMap Directions",
  description:
    "Plan your Sunday visit, get step-by-step OpenStreetMap driving directions to our sanctuary in Brgy. San Nicolas II, Dasmariñas, send a prayer request, or join a LifeGroup.",
  path: "/connect",
});

export default function ConnectPage() {
  return <ConnectView />;
}
