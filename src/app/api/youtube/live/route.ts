import { NextResponse } from "next/server";
import { CHURCH_INFO } from "@/lib/church-data";
import { checkRateLimit } from "@/lib/security";
import { checkYoutubeChannelLive } from "@/lib/youtube-live";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const rateLimitBlock = checkRateLimit(request, "youtube-live", 30, 5 * 60_000);
  if (rateLimitBlock) return rateLimitBlock;

  const channelId =
    process.env.YOUTUBE_CHANNEL_ID?.trim() || CHURCH_INFO.youtubeChannelId;
  const status = await checkYoutubeChannelLive(channelId);

  return NextResponse.json(status, {
    headers: {
      "Cache-Control": "public, max-age=30, s-maxage=60, stale-while-revalidate=120",
    },
  });
}
