import { renderSanctuaryOgImage } from "@/lib/og-render";
import { OG_PAGE_PRESETS, resolveOgPageKey } from "@/lib/seo";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  // Strict allowlist lookup prevents arbitrary query-string cache busting
  const pageKey = resolveOgPageKey(searchParams.get("page"));
  const preset = OG_PAGE_PRESETS[pageKey];

  const image = await renderSanctuaryOgImage({
    title: preset.title,
    eyebrow: preset.eyebrow,
  });

  image.headers.set(
    "Cache-Control",
    "public, max-age=86400, s-maxage=604800, stale-while-revalidate=2592000"
  );
  return image;
}
