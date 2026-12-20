import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSiteSettings } from "@/lib/content-service";
import { ensureDatabaseSchema, getSql } from "@/lib/db";
import { revalidatePublicPages } from "@/lib/revalidate-site";
import { assertSameOrigin, sanitizeYoutubeEmbedUrl } from "@/lib/security";
import { CHURCH_INFO } from "@/lib/church-data";

export async function PUT(request: Request) {
  const originBlock = assertSameOrigin(request);
  if (originBlock) return originBlock;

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

    const safeYoutubeUrl =
      body.youtubeEmbedUrl !== undefined
        ? sanitizeYoutubeEmbedUrl(body.youtubeEmbedUrl, CHURCH_INFO.youtubeEmbedUrl)
        : undefined;

    const updates: Array<[string, string | undefined]> = [
      ["youtube_embed_url", safeYoutubeUrl],
      ["gcash_number", body.gcashNumber?.trim().slice(0, 40)],
      ["maya_number", body.mayaNumber?.trim().slice(0, 40)],
      ["quote_text", body.quoteText?.trim().slice(0, 400)],
      ["quote_author", body.quoteAuthor?.trim().slice(0, 120)],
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

    revalidatePublicPages(["/", "/livestream", "/giving"]);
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
