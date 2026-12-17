import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getMediaQuota, getSiteSettings } from "@/lib/content-service";
import { ensureDatabaseSchema, getSql } from "@/lib/db";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const ready = await ensureDatabaseSchema();
    const sql = getSql();
    if (!ready || !sql) {
      return NextResponse.json(
        { error: "Database connection unavailable." },
        { status: 503 }
      );
    }

    const [
      pulpitRows,
      eventRows,
      workshopRows,
      connectRows,
      pianoRows,
      mediaRows,
      settings,
      mediaQuota,
    ] = await Promise.all([
      sql`SELECT id, title, speaker, excerpt, link, thumbnail, sort_order, published, created_at FROM pulpit_messages ORDER BY sort_order ASC, created_at DESC`,
      sql`SELECT id, title, category, day_label, time_label, schedule_label, description, location, image, image_alt, href, sort_order, published, created_at FROM church_events ORDER BY sort_order ASC, created_at DESC`,
      sql`SELECT id, number_label, title, subtitle, description, image_url, image_alt, focus_areas, sort_order, published, created_at FROM church_workshops ORDER BY sort_order ASC, created_at DESC`,
      sql`SELECT id, topic, name, email, phone, message, visitor_address, status, created_at FROM connect_submissions ORDER BY created_at DESC`,
      sql`SELECT id, student_name, answers, created_at FROM piano_exercise_submissions ORDER BY created_at DESC`,
      sql`SELECT id, filename, mime_type, size_bytes, created_at FROM media_assets ORDER BY created_at DESC`,
      getSiteSettings(),
      getMediaQuota(),
    ]);

    return NextResponse.json({
      pulpitMessages: pulpitRows,
      events: eventRows,
      workshops: workshopRows,
      connectSubmissions: connectRows,
      pianoSubmissions: pianoRows,
      mediaAssets: mediaRows,
      settings,
      mediaQuota,
    });
  } catch (error) {
    console.error("Admin overview error:", error);
    return NextResponse.json(
      { error: "Failed to load studio data." },
      { status: 500 }
    );
  }
}
