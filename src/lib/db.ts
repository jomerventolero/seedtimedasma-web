import { neon, NeonQueryFunction } from "@neondatabase/serverless";
import {
  CHURCH_INFO,
  RECENT_PULPIT_MESSAGES,
  WEEKLY_GATHERINGS,
  WORKSHOPS,
} from "@/lib/church-data";

export const MEDIA_LIMITS = {
  MAX_FILE_BYTES: 500 * 1024, // 500 KB max per image
  MAX_IMAGES: 40, // Max 40 uploaded images
  MAX_TOTAL_BYTES: 20 * 1024 * 1024, // 20 MB total media budget (Neon free tier friendly)
  ALLOWED_MIME_TYPES: ["image/webp", "image/jpeg", "image/png"] as const,
} as const;

let cachedSql: NeonQueryFunction<false, false> | null = null;
let schemaPromise: Promise<void> | null = null;

export function getSql(): NeonQueryFunction<false, false> | null {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  if (!cachedSql) {
    cachedSql = neon(url);
  }
  return cachedSql;
}

export async function ensureDatabaseSchema(): Promise<boolean> {
  const sql = getSql();
  if (!sql) return false;

  if (!schemaPromise) {
    schemaPromise = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS media_assets (
          id TEXT PRIMARY KEY,
          filename TEXT NOT NULL,
          mime_type TEXT NOT NULL,
          size_bytes INTEGER NOT NULL,
          data_base64 TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS pulpit_messages (
          id TEXT PRIMARY KEY,
          title TEXT NOT NULL,
          speaker TEXT NOT NULL DEFAULT 'SHCI Ministry',
          excerpt TEXT NOT NULL DEFAULT '',
          link TEXT NOT NULL,
          thumbnail TEXT NOT NULL,
          sort_order INTEGER NOT NULL DEFAULT 0,
          published BOOLEAN NOT NULL DEFAULT TRUE,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS church_events (
          id TEXT PRIMARY KEY,
          title TEXT NOT NULL,
          category TEXT NOT NULL,
          day_label TEXT NOT NULL,
          time_label TEXT NOT NULL,
          schedule_label TEXT NOT NULL,
          description TEXT NOT NULL,
          location TEXT NOT NULL,
          image TEXT NOT NULL,
          image_alt TEXT NOT NULL,
          href TEXT NOT NULL DEFAULT '/connect?topic=visit',
          sort_order INTEGER NOT NULL DEFAULT 0,
          published BOOLEAN NOT NULL DEFAULT TRUE,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS church_workshops (
          id TEXT PRIMARY KEY,
          number_label TEXT NOT NULL,
          title TEXT NOT NULL,
          subtitle TEXT NOT NULL,
          description TEXT NOT NULL,
          image_url TEXT NOT NULL,
          image_alt TEXT NOT NULL,
          focus_areas JSONB NOT NULL DEFAULT '[]'::jsonb,
          sort_order INTEGER NOT NULL DEFAULT 0,
          published BOOLEAN NOT NULL DEFAULT TRUE,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS connect_submissions (
          id TEXT PRIMARY KEY,
          topic TEXT NOT NULL DEFAULT 'general',
          name TEXT NOT NULL,
          email TEXT NOT NULL,
          phone TEXT NOT NULL DEFAULT '',
          message TEXT NOT NULL,
          visitor_address TEXT NOT NULL DEFAULT '',
          status TEXT NOT NULL DEFAULT 'new',
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS piano_exercise_submissions (
          id TEXT PRIMARY KEY,
          student_name TEXT NOT NULL,
          answers JSONB NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS site_settings (
          key TEXT PRIMARY KEY,
          value TEXT NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;

      // Seed pulpit_messages if empty
      const pulpitCount = await sql`SELECT COUNT(*)::int AS count FROM pulpit_messages`;
      if ((pulpitCount[0]?.count ?? 0) === 0) {
        for (let i = 0; i < RECENT_PULPIT_MESSAGES.length; i++) {
          const item = RECENT_PULPIT_MESSAGES[i];
          await sql`
            INSERT INTO pulpit_messages (id, title, speaker, excerpt, link, thumbnail, sort_order, published)
            VALUES (
              ${item.id},
              ${item.title},
              ${item.speaker ?? "SHCI Ministry"},
              ${item.excerpt ?? ""},
              ${item.link},
              ${item.thumbnail},
              ${i},
              TRUE
            )
            ON CONFLICT (id) DO NOTHING
          `;
        }
      }

      // Seed church_events if empty
      const eventsCount = await sql`SELECT COUNT(*)::int AS count FROM church_events`;
      if ((eventsCount[0]?.count ?? 0) === 0) {
        for (let i = 0; i < WEEKLY_GATHERINGS.length; i++) {
          const item = WEEKLY_GATHERINGS[i];
          await sql`
            INSERT INTO church_events (
              id, title, category, day_label, time_label, schedule_label,
              description, location, image, image_alt, href, sort_order, published
            )
            VALUES (
              ${item.id},
              ${item.title},
              ${item.category},
              ${item.day},
              ${item.time},
              ${item.scheduleLabel},
              ${item.description},
              ${item.location},
              ${item.image},
              ${item.imageAlt},
              ${item.href},
              ${i},
              TRUE
            )
            ON CONFLICT (id) DO NOTHING
          `;
        }
      }

      // Seed church_workshops if empty
      const workshopsCount = await sql`SELECT COUNT(*)::int AS count FROM church_workshops`;
      if ((workshopsCount[0]?.count ?? 0) === 0) {
        for (let i = 0; i < WORKSHOPS.length; i++) {
          const item = WORKSHOPS[i];
          await sql`
            INSERT INTO church_workshops (
              id, number_label, title, subtitle, description, image_url, image_alt, focus_areas, sort_order, published
            )
            VALUES (
              ${item.id},
              ${item.number},
              ${item.title},
              ${item.subtitle},
              ${item.description},
              ${item.imageUrl},
              ${item.imageAlt},
              ${JSON.stringify(item.focusAreas)}::jsonb,
              ${i},
              TRUE
            )
            ON CONFLICT (id) DO NOTHING
          `;
        }
      }

      // Seed site_settings defaults
      const defaultSettings: Array<[string, string]> = [
        ["youtube_embed_url", CHURCH_INFO.youtubeEmbedUrl],
        ["gcash_number", CHURCH_INFO.giving.gcash],
        ["maya_number", CHURCH_INFO.giving.maya],
        ["quote_text", CHURCH_INFO.quote.text],
        ["quote_author", CHURCH_INFO.quote.author],
      ];

      for (const [key, value] of defaultSettings) {
        await sql`
          INSERT INTO site_settings (key, value)
          VALUES (${key}, ${value})
          ON CONFLICT (key) DO NOTHING
        `;
      }
    })().catch((err) => {
      schemaPromise = null;
      throw err;
    });
  }

  await schemaPromise;
  return true;
}
