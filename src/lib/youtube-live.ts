export interface YoutubeLiveStatus {
  isLive: boolean;
  videoId: string | null;
  embedUrl: string | null;
  watchUrl: string | null;
  title: string | null;
  checkedAt: string;
}

const CHANNEL_ID_PATTERN = /^UC[a-zA-Z0-9_-]{22}$/;
const CANONICAL_WATCH_PATTERN =
  /<link\s+rel="canonical"\s+href="https:\/\/www\.youtube\.com\/watch\?v=([a-zA-Z0-9_-]{11})"/;
const OG_TITLE_PATTERN = /<meta\s+property="og:title"\s+content="([^"]+)"/;

const OFFLINE_RESULT: Omit<YoutubeLiveStatus, "checkedAt"> = {
  isLive: false,
  videoId: null,
  embedUrl: null,
  watchUrl: null,
  title: null,
};

export function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => {
      const codePoint = Number.parseInt(hex, 16);
      return Number.isFinite(codePoint) ? String.fromCodePoint(codePoint) : "";
    })
    .replace(/&#([0-9]+);/g, (_, dec) => {
      const codePoint = Number.parseInt(dec, 10);
      return Number.isFinite(codePoint) ? String.fromCodePoint(codePoint) : "";
    })
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

export function parseYoutubeLiveHtml(
  html: string
): Omit<YoutubeLiveStatus, "checkedAt"> {
  const canonicalMatch = html.match(CANONICAL_WATCH_PATTERN);
  const videoId = canonicalMatch?.[1] ?? null;

  if (!videoId) {
    return OFFLINE_RESULT;
  }

  const isLiveNow = /"isLiveNow"\s*:\s*true/.test(html);
  const isLive = /"isLive"\s*:\s*true/.test(html);
  const isUpcoming = /"isUpcoming"\s*:\s*true/.test(html);
  const isOffline = /"status"\s*:\s*"LIVE_STREAM_OFFLINE"/.test(html);
  const isPlayableOk = /"status"\s*:\s*"OK"/.test(html);

  const liveConfirmed =
    !isUpcoming && !isOffline && (isLiveNow || (isLive && isPlayableOk));

  if (!liveConfirmed) {
    return OFFLINE_RESULT;
  }

  const rawTitle = html.match(OG_TITLE_PATTERN)?.[1] ?? null;
  const decodedTitle = rawTitle
    ? decodeHtmlEntities(rawTitle).trim().slice(0, 160)
    : null;

  return {
    isLive: true,
    videoId,
    embedUrl: `https://www.youtube.com/embed/${videoId}`,
    watchUrl: `https://www.youtube.com/watch?v=${videoId}`,
    title: decodedTitle && decodedTitle.length > 0 ? decodedTitle : null,
  };
}

export async function checkYoutubeChannelLive(
  channelId: string
): Promise<YoutubeLiveStatus> {
  const checkedAt = new Date().toISOString();

  if (!CHANNEL_ID_PATTERN.test(channelId)) {
    return { ...OFFLINE_RESULT, checkedAt };
  }

  try {
    const response = await fetch(
      `https://www.youtube.com/channel/${channelId}/live`,
      {
        method: "GET",
        redirect: "follow",
        cache: "no-store",
        signal: AbortSignal.timeout(6000),
        headers: {
          "User-Agent":
            "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
          "Accept-Language": "en-US,en;q=0.9",
        },
      }
    );

    if (!response.ok) {
      return { ...OFFLINE_RESULT, checkedAt };
    }

    const html = await response.text();
    const parsed = parseYoutubeLiveHtml(html);

    return {
      ...parsed,
      checkedAt,
    };
  } catch (error) {
    console.warn("YouTube live check failed:", error);
    return { ...OFFLINE_RESULT, checkedAt };
  }
}
