import { OG_SIZE, renderSanctuaryOgImage } from "@/lib/og-render";

export const runtime = "nodejs";
export const alt =
  "Seedtime & Harvest Church International — Making Jesus Known, One Life at a Time";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return renderSanctuaryOgImage({
    title: "Seedtime & Harvest Church International",
    eyebrow: "Dasmariñas, Cavite · Sunday Worship 10:30 AM",
  });
}
