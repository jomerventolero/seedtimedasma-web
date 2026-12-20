import crypto from "crypto";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { ensureDatabaseSchema, getSql } from "@/lib/db";
import { revalidatePublicPages } from "@/lib/revalidate-site";
import { assertSameOrigin, sanitizeSafeUrl } from "@/lib/security";

export async function POST(request: Request) {
  const originBlock = assertSameOrigin(request);
  if (originBlock) return originBlock;

  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      title?: string;
      speaker?: string;
      excerpt?: string;
      link?: string;
      thumbnail?: string;
      sort_order?: number;
      published?: boolean;
    };

    const title = body.title?.trim() || "";
    const speaker = body.speaker?.trim() || "SHCI Ministry";
    const excerpt = body.excerpt?.trim() || "";
    const link = sanitizeSafeUrl(body.link, "https://www.facebook.com/SHCIFAMILY");
    const thumbnail = sanitizeSafeUrl(body.thumbnail, "/images/pulpit/pulpit-01.jpg");
    const sortOrder = Number.isFinite(body.sort_order) ? Number(body.sort_order) : 0;
    const published = body.published ?? true;

    if (!title) {
      return NextResponse.json({ error: "Title is required." }, { status: 400 });
    }

    const ready = await ensureDatabaseSchema();
    const sql = getSql();
    if (!ready || !sql) {
      return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
    }

    const id = crypto.randomUUID();
    const rows = await sql`
      INSERT INTO pulpit_messages (
        id, title, speaker, excerpt, link, thumbnail, sort_order, published
      )
      VALUES (
        ${id}, ${title}, ${speaker}, ${excerpt}, ${link}, ${thumbnail}, ${sortOrder}, ${published}
      )
      RETURNING id, title, speaker, excerpt, link, thumbnail, sort_order, published, created_at
    `;

    revalidatePublicPages(["/livestream"]);
    return NextResponse.json({ item: rows[0] }, { status: 201 });
  } catch (error) {
    console.error("Create pulpit message failed:", error);
    return NextResponse.json({ error: "Failed to create message." }, { status: 500 });
  }
}
