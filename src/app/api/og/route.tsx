import { renderSanctuaryOgImage } from "@/lib/og-render";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title =
    searchParams.get("title")?.trim() ||
    "Seedtime & Harvest Church International";
  const eyebrow =
    searchParams.get("eyebrow")?.trim() ||
    "Dasmariñas, Cavite · Sunday Worship 10:30 AM";

  const image = await renderSanctuaryOgImage({ title, eyebrow });
  image.headers.set(
    "Cache-Control",
    "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800"
  );
  return image;
}
