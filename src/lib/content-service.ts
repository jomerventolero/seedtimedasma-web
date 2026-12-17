import {
  CHURCH_INFO,
  GatheringCategory,
  GatheringItem,
  RECENT_PULPIT_MESSAGES,
  SermonReflection,
  WEEKLY_GATHERINGS,
  WORKSHOPS,
  WorkshopItem,
} from "@/lib/church-data";
import { ensureDatabaseSchema, getSql, MEDIA_LIMITS } from "@/lib/db";

export interface SiteSettings {
  youtubeEmbedUrl: string;
  gcashNumber: string;
  mayaNumber: string;
  quoteText: string;
  quoteAuthor: string;
}

export interface MediaQuota {
  count: number;
  maxImages: number;
  totalBytes: number;
  maxTotalBytes: number;
  maxFileBytes: number;
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  youtubeEmbedUrl: CHURCH_INFO.youtubeEmbedUrl,
  gcashNumber: CHURCH_INFO.giving.gcash,
  mayaNumber: CHURCH_INFO.giving.maya,
  quoteText: CHURCH_INFO.quote.text,
  quoteAuthor: CHURCH_INFO.quote.author,
};

export async function getPublicPulpitMessages(): Promise<SermonReflection[]> {
  try {
    const ready = await ensureDatabaseSchema();
    const sql = getSql();
    if (!ready || !sql) return RECENT_PULPIT_MESSAGES;

    const rows = await sql`
      SELECT id, title, speaker, excerpt, link, thumbnail
      FROM pulpit_messages
      WHERE published = TRUE
      ORDER BY sort_order ASC, created_at DESC
    `;

    if (!rows.length) return RECENT_PULPIT_MESSAGES;

    return rows.map((row) => ({
      id: String(row.id),
      title: String(row.title),
      speaker: row.speaker ? String(row.speaker) : undefined,
      excerpt: row.excerpt ? String(row.excerpt) : undefined,
      link: String(row.link),
      thumbnail: String(row.thumbnail),
    }));
  } catch (error) {
    console.error("Failed to fetch pulpit messages from Neon:", error);
    return RECENT_PULPIT_MESSAGES;
  }
}

export async function getPublicEvents(): Promise<GatheringItem[]> {
  try {
    const ready = await ensureDatabaseSchema();
    const sql = getSql();
    if (!ready || !sql) return WEEKLY_GATHERINGS;

    const rows = await sql`
      SELECT id, title, category, day_label, time_label, schedule_label,
             description, location, image, image_alt, href
      FROM church_events
      WHERE published = TRUE
      ORDER BY sort_order ASC, created_at DESC
    `;

    if (!rows.length) return WEEKLY_GATHERINGS;

    return rows.map((row) => ({
      id: String(row.id),
      title: String(row.title),
      category: String(row.category) as GatheringCategory,
      day: String(row.day_label),
      time: String(row.time_label),
      scheduleLabel: String(row.schedule_label),
      description: String(row.description),
      location: String(row.location),
      image: String(row.image),
      imageAlt: String(row.image_alt),
      href: String(row.href),
    }));
  } catch (error) {
    console.error("Failed to fetch events from Neon:", error);
    return WEEKLY_GATHERINGS;
  }
}

export async function getPublicWorkshops(): Promise<WorkshopItem[]> {
  try {
    const ready = await ensureDatabaseSchema();
    const sql = getSql();
    if (!ready || !sql) return WORKSHOPS;

    const rows = await sql`
      SELECT id, number_label, title, subtitle, description, image_url, image_alt, focus_areas
      FROM church_workshops
      WHERE published = TRUE
      ORDER BY sort_order ASC, created_at DESC
    `;

    if (!rows.length) return WORKSHOPS;

    return rows.map((row) => ({
      id: String(row.id),
      number: String(row.number_label),
      title: String(row.title),
      subtitle: String(row.subtitle),
      description: String(row.description),
      imageUrl: String(row.image_url),
      imageAlt: String(row.image_alt),
      focusAreas: Array.isArray(row.focus_areas)
        ? row.focus_areas.map((item) => String(item))
        : [],
    }));
  } catch (error) {
    console.error("Failed to fetch workshops from Neon:", error);
    return WORKSHOPS;
  }
}

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const ready = await ensureDatabaseSchema();
    const sql = getSql();
    if (!ready || !sql) return DEFAULT_SITE_SETTINGS;

    const rows = await sql`SELECT key, value FROM site_settings`;
    const map = new Map<string, string>();
    for (const row of rows) {
      map.set(String(row.key), String(row.value));
    }

    return {
      youtubeEmbedUrl: map.get("youtube_embed_url") ?? DEFAULT_SITE_SETTINGS.youtubeEmbedUrl,
      gcashNumber: map.get("gcash_number") ?? DEFAULT_SITE_SETTINGS.gcashNumber,
      mayaNumber: map.get("maya_number") ?? DEFAULT_SITE_SETTINGS.mayaNumber,
      quoteText: map.get("quote_text") ?? DEFAULT_SITE_SETTINGS.quoteText,
      quoteAuthor: map.get("quote_author") ?? DEFAULT_SITE_SETTINGS.quoteAuthor,
    };
  } catch (error) {
    console.error("Failed to fetch site settings from Neon:", error);
    return DEFAULT_SITE_SETTINGS;
  }
}

export async function getMediaQuota(): Promise<MediaQuota> {
  try {
    const ready = await ensureDatabaseSchema();
    const sql = getSql();
    if (!ready || !sql) {
      return {
        count: 0,
        maxImages: MEDIA_LIMITS.MAX_IMAGES,
        totalBytes: 0,
        maxTotalBytes: MEDIA_LIMITS.MAX_TOTAL_BYTES,
        maxFileBytes: MEDIA_LIMITS.MAX_FILE_BYTES,
      };
    }

    const rows = await sql`
      SELECT COUNT(*)::int AS count, COALESCE(SUM(size_bytes), 0)::bigint AS total_bytes
      FROM media_assets
    `;

    return {
      count: Number(rows[0]?.count ?? 0),
      maxImages: MEDIA_LIMITS.MAX_IMAGES,
      totalBytes: Number(rows[0]?.total_bytes ?? 0),
      maxTotalBytes: MEDIA_LIMITS.MAX_TOTAL_BYTES,
      maxFileBytes: MEDIA_LIMITS.MAX_FILE_BYTES,
    };
  } catch (error) {
    console.error("Failed to fetch media quota from Neon:", error);
    return {
      count: 0,
      maxImages: MEDIA_LIMITS.MAX_IMAGES,
      totalBytes: 0,
      maxTotalBytes: MEDIA_LIMITS.MAX_TOTAL_BYTES,
      maxFileBytes: MEDIA_LIMITS.MAX_FILE_BYTES,
    };
  }
}
