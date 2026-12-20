import { NextResponse } from "next/server";

interface BucketRecord {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, BucketRecord>();
let lastPruneAt = 0;

function pruneExpired(now: number) {
  if (now - lastPruneAt < 60_000) return;
  lastPruneAt = now;
  for (const [key, record] of rateLimitStore.entries()) {
    if (record.resetAt <= now) {
      rateLimitStore.delete(key);
    }
  }
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || "unknown";
}

export function checkRateLimit(
  request: Request,
  bucket: string,
  limit: number,
  windowMs: number
): NextResponse | null {
  const now = Date.now();
  pruneExpired(now);

  const ip = getClientIp(request);
  const key = `${bucket}:${ip}`;
  const existing = rateLimitStore.get(key);

  if (!existing || existing.resetAt <= now) {
    rateLimitStore.set(key, { count: 1, resetAt: now + windowMs });
    return null;
  }

  if (existing.count >= limit) {
    const retryAfter = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
    return NextResponse.json(
      { error: "Too many requests. Please wait a moment and try again." },
      {
        status: 429,
        headers: {
          "Retry-After": String(retryAfter),
        },
      }
    );
  }

  existing.count += 1;
  return null;
}

export function assertSameOrigin(request: Request): NextResponse | null {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) {
    return null;
  }

  try {
    const originHost = new URL(origin).host;
    if (originHost !== host) {
      return NextResponse.json(
        { error: "Forbidden cross-origin request." },
        { status: 403 }
      );
    }
  } catch {
    return NextResponse.json({ error: "Invalid Origin header." }, { status: 403 });
  }

  return null;
}

export function isValidEmail(email: string): boolean {
  if (email.length > 160) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function sanitizeSafeUrl(
  raw: string | undefined,
  fallback: string
): string {
  const value = raw?.trim();
  if (!value) return fallback;
  if (value.startsWith("/") && !value.startsWith("//")) {
    return value;
  }
  try {
    const parsed = new URL(value);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
  } catch {
    return fallback;
  }
  return fallback;
}

export function sanitizeYoutubeEmbedUrl(
  raw: string | undefined,
  fallback: string
): string {
  const value = raw?.trim();
  if (!value) return fallback;
  try {
    const parsed = new URL(value);
    const allowedHosts = [
      "www.youtube.com",
      "youtube.com",
      "www.youtube-nocookie.com",
    ];
    if (
      parsed.protocol === "https:" &&
      allowedHosts.includes(parsed.hostname) &&
      parsed.pathname.startsWith("/embed/")
    ) {
      return `${parsed.origin}${parsed.pathname}`;
    }
  } catch {
    return fallback;
  }
  return fallback;
}

export function detectImageMimeFromMagicBytes(
  buffer: Buffer
): "image/jpeg" | "image/png" | "image/webp" | null {
  if (buffer.length < 12) return null;

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return "image/jpeg";
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return "image/png";
  }

  // WebP: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
    buffer.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "image/webp";
  }

  return null;
}
