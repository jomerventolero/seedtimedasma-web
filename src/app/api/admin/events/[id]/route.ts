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
      category?: string;
      day_label?: string;
      time_label?: string;
      schedule_label?: string;
      description?: string;
      location?: string;
      image?: string;
      image_alt?: string;
      href?: string;
      sort_order?: number;
      published?: boolean;
    };

    const ready = await ensureDatabaseSchema();
    const sql = getSql();
    if (!ready || !sql) {
      return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
    }

    const safeImage =
      body.image !== undefined ? sanitizeSafeUrl(body.image, "") || null : null;
    const safeHref =
      body.href !== undefined ? sanitizeSafeUrl(body.href, "") || null : null;

    const rows = await sql`
      UPDATE church_events
      SET
        title = COALESCE(${body.title?.trim() || null}, title),
        category = COALESCE(${body.category?.trim() || null}, category),
        day_label = COALESCE(${body.day_label?.trim() || null}, day_label),
        time_label = COALESCE(${body.time_label?.trim() || null}, time_label),
        schedule_label = COALESCE(${body.schedule_label?.trim() || null}, schedule_label),
        description = COALESCE(${body.description?.trim() || null}, description),
        location = COALESCE(${body.location?.trim() || null}, location),
        image = COALESCE(${safeImage}, image),
        image_alt = COALESCE(${body.image_alt?.trim() || null}, image_alt),
        href = COALESCE(${safeHref}, href),
        sort_order = COALESCE(${body.sort_order !== undefined ? Number(body.sort_order) : null}, sort_order),
        published = COALESCE(${body.published !== undefined ? Boolean(body.published) : null}, published)
      WHERE id = ${id}
      RETURNING id, title, category, day_label, time_label, schedule_label,
                description, location, image, image_alt, href, sort_order, published, created_at
    `;

    if (!rows.length) {
      return NextResponse.json({ error: "Event not found." }, { status: 404 });
    }

    revalidatePublicPages(["/", "/events"]);
    return NextResponse.json({ item: rows[0] });
  } catch (error) {
    console.error("Update event failed:", error);
    return NextResponse.json({ error: "Failed to update event." }, { status: 500 });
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

    await sql`DELETE FROM church_events WHERE id = ${id}`;
    revalidatePublicPages(["/", "/events"]);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Delete event failed:", error);
    return NextResponse.json({ error: "Failed to delete event." }, { status: 500 });
  }
}
