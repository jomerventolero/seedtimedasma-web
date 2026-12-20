import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { ensureDatabaseSchema, getSql } from "@/lib/db";
import { revalidatePublicPages } from "@/lib/revalidate-site";
import { assertSameOrigin, sanitizeSafeUrl } from "@/lib/security";

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const originBlock = assertSameOrigin(request);
  if (originBlock) return originBlock;

  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = (await request.json()) as {
      title?: string;
      speaker?: string;
      excerpt?: string;
      link?: string;
      thumbnail?: string;
      sort_order?: number;
      published?: boolean;
    };

    const ready = await ensureDatabaseSchema();
    const sql = getSql();
    if (!ready || !sql) {
      return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
    }

    const safeLink =
      body.link !== undefined ? sanitizeSafeUrl(body.link, "") || null : null;
    const safeThumbnail =
      body.thumbnail !== undefined
        ? sanitizeSafeUrl(body.thumbnail, "") || null
        : null;

    const rows = await sql`
      UPDATE pulpit_messages
      SET
        title = COALESCE(${body.title?.trim() || null}, title),
        speaker = COALESCE(${body.speaker?.trim() || null}, speaker),
        excerpt = COALESCE(${body.excerpt !== undefined ? body.excerpt.trim() : null}, excerpt),
        link = COALESCE(${safeLink}, link),
        thumbnail = COALESCE(${safeThumbnail}, thumbnail),
        sort_order = COALESCE(${body.sort_order !== undefined ? Number(body.sort_order) : null}, sort_order),
        published = COALESCE(${body.published !== undefined ? Boolean(body.published) : null}, published)
      WHERE id = ${id}
      RETURNING id, title, speaker, excerpt, link, thumbnail, sort_order, published, created_at
    `;

    if (!rows.length) {
      return NextResponse.json({ error: "Message not found." }, { status: 404 });
    }

    revalidatePublicPages(["/livestream"]);
    return NextResponse.json({ item: rows[0] });
  } catch (error) {
    console.error("Update pulpit message failed:", error);
    return NextResponse.json({ error: "Failed to update message." }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const originBlock = assertSameOrigin(request);
  if (originBlock) return originBlock;

  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const ready = await ensureDatabaseSchema();
    const sql = getSql();
    if (!ready || !sql) {
      return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
    }

    await sql`DELETE FROM pulpit_messages WHERE id = ${id}`;
    revalidatePublicPages(["/livestream"]);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Delete pulpit message failed:", error);
    return NextResponse.json({ error: "Failed to delete message." }, { status: 500 });
  }
}
