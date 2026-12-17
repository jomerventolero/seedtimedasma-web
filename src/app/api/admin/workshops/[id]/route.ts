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
      number_label?: string;
      title?: string;
      subtitle?: string;
      description?: string;
      image_url?: string;
      image_alt?: string;
      focus_areas?: string[];
      sort_order?: number;
      published?: boolean;
    };

    const ready = await ensureDatabaseSchema();
    const sql = getSql();
    if (!ready || !sql) {
      return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
    }

    const focusAreasJson = Array.isArray(body.focus_areas)
      ? JSON.stringify(body.focus_areas.map((s) => String(s).trim()).filter(Boolean))
      : null;

    const rows = await sql`
      UPDATE church_workshops
      SET
        number_label = COALESCE(${body.number_label?.trim() || null}, number_label),
        title = COALESCE(${body.title?.trim() || null}, title),
        subtitle = COALESCE(${body.subtitle?.trim() || null}, subtitle),
        description = COALESCE(${body.description?.trim() || null}, description),
        image_url = COALESCE(${body.image_url?.trim() || null}, image_url),
        image_alt = COALESCE(${body.image_alt?.trim() || null}, image_alt),
        focus_areas = COALESCE(${focusAreasJson}::jsonb, focus_areas),
        sort_order = COALESCE(${body.sort_order !== undefined ? Number(body.sort_order) : null}, sort_order),
        published = COALESCE(${body.published !== undefined ? Boolean(body.published) : null}, published)
      WHERE id = ${id}
      RETURNING id, number_label, title, subtitle, description, image_url, image_alt,
                focus_areas, sort_order, published, created_at
    `;

    if (!rows.length) {
      return NextResponse.json({ error: "Workshop not found." }, { status: 404 });
    }

    return NextResponse.json({ item: rows[0] });
  } catch (error) {
    console.error("Update workshop failed:", error);
    return NextResponse.json({ error: "Failed to update workshop." }, { status: 500 });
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

    await sql`DELETE FROM church_workshops WHERE id = ${id}`;
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Delete workshop failed:", error);
    return NextResponse.json({ error: "Failed to delete workshop." }, { status: 500 });
  }
}
