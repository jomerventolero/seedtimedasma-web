import { neon, NeonQueryFunction } from "@neondatabase/serverless";

export const MEDIA_LIMITS = {
  MAX_FILE_BYTES: 500 * 1024, // 500 KB max per image
  MAX_IMAGES: 40, // Max 40 uploaded images
  MAX_TOTAL_BYTES: 20 * 1024 * 1024, // 20 MB total media budget (Neon free tier friendly)
  ALLOWED_MIME_TYPES: ["image/webp", "image/jpeg", "image/png"] as const,
} as const;

let cachedSql: NeonQueryFunction<false, false> | null = null;

export function getSql(): NeonQueryFunction<false, false> | null {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  if (!cachedSql) {
    cachedSql = neon(url);
  }
  return cachedSql;
}

/**
 * Fast zero-query readiness check. Schema creation and seeding live in
 * `scripts/init-db.mjs` (`pnpm db:init`) so serverless cold starts do not
 * spend ~15 DDL/seed round-trips against Neon on every wake-up.
 */
export async function ensureDatabaseSchema(): Promise<boolean> {
  return Boolean(getSql());
}
