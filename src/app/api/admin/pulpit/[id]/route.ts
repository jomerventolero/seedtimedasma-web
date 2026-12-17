import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { ensureDatabaseSchema, getSql } from "@/lib/db";

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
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

    const rows = await sql`
      UPDATE pulpit_messages
      SET
        title = COALESCE(${body.title?.trim() || null}, title),
        speaker = COALESCE(${body.speaker?.trim() || null}, speaker),
        excerpt = COALESCE(${body.excerpt !== undefined ? body.excerpt.trim() : null}, excerpt),
        link = COALESCE(${body.link?.trim() || null}, link),
        thumbnail = COALESCE(${body.thumbnail?.trim() || null}, thumbnail),
        sort_order = COALESCE(${body.sort_order !== undefined ? Number(body.sort_order) : null}, sort_order),
        published = COALESCE(${body.published !== undefined ? Boolean(body.published) : null}, published)
      WHERE id = ${id}
      RETURNING id, title, speaker, excerpt, link, thumbnail, sort_order, published, created_at
    `;

    if (!rows.length) {
      return NextResponse.json({ error: "Message not found." }, { status: 404 });
    }

    return NextResponse.json({ item: rows[0] });
  } catch (error) {
    console.error("Update pulpit message failed:", error);
    return NextResponse.json({ error: "Failed to update message." }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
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
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Delete pulpit message failed:", error);
    return NextResponse.json({ error: "Failed to delete message." }, { status: 500 });
  }
}
