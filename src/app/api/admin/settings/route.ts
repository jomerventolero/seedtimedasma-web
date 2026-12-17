import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSiteSettings } from "@/lib/content-service";
import { ensureDatabaseSchema, getSql } from "@/lib/db";

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      youtubeEmbedUrl?: string;
      gcashNumber?: string;
      mayaNumber?: string;
      quoteText?: string;
      quoteAuthor?: string;
    };

    const ready = await ensureDatabaseSchema();
    const sql = getSql();
    if (!ready || !sql) {
      return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
    }

    const updates: Array<[string, string | undefined]> = [
      ["youtube_embed_url", body.youtubeEmbedUrl?.trim()],
      ["gcash_number", body.gcashNumber?.trim()],
      ["maya_number", body.mayaNumber?.trim()],
      ["quote_text", body.quoteText?.trim()],
      ["quote_author", body.quoteAuthor?.trim()],
    ];

    for (const [key, value] of updates) {
      if (value !== undefined && value.length > 0) {
        await sql`
          INSERT INTO site_settings (key, value, updated_at)
          VALUES (${key}, ${value}, NOW())
          ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()
        `;
      }
    }

    const settings = await getSiteSettings();
    return NextResponse.json({ settings });
  } catch (error) {
    console.error("Update site settings failed:", error);
    return NextResponse.json(
      { error: "Failed to update settings." },
      { status: 500 }
    );
  }
}
