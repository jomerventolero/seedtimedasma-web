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

    const title = body.title?.trim() || "";
    const category = body.category?.trim() || "Worship";
    const dayLabel = body.day_label?.trim() || "Every Sunday";
    const timeLabel = body.time_label?.trim() || "10:30 AM";
    const scheduleLabel =
      body.schedule_label?.trim() || `${dayLabel.toUpperCase()} · ${timeLabel}`;
    const description = body.description?.trim() || "";
    const location =
      body.location?.trim() || "Main Sanctuary · San Nicolas II, Dasmariñas";
    const image = sanitizeSafeUrl(body.image, "/images/sunday-service.png");
    const imageAlt = body.image_alt?.trim() || title;
    const href = sanitizeSafeUrl(body.href, "/connect?topic=visit");
    const sortOrder = Number.isFinite(body.sort_order) ? Number(body.sort_order) : 0;
    const published = body.published ?? true;

    if (!title || !description) {
      return NextResponse.json(
        { error: "Title and description are required." },
        { status: 400 }
      );
    }

    const ready = await ensureDatabaseSchema();
    const sql = getSql();
    if (!ready || !sql) {
      return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
    }

    const id = crypto.randomUUID();
    const rows = await sql`
      INSERT INTO church_events (
        id, title, category, day_label, time_label, schedule_label,
        description, location, image, image_alt, href, sort_order, published
      )
      VALUES (
        ${id}, ${title}, ${category}, ${dayLabel}, ${timeLabel}, ${scheduleLabel},
        ${description}, ${location}, ${image}, ${imageAlt}, ${href}, ${sortOrder}, ${published}
      )
      RETURNING id, title, category, day_label, time_label, schedule_label,
                description, location, image, image_alt, href, sort_order, published, created_at
    `;

    revalidatePublicPages(["/", "/events"]);
    return NextResponse.json({ item: rows[0] }, { status: 201 });
  } catch (error) {
    console.error("Create event failed:", error);
    return NextResponse.json({ error: "Failed to create event." }, { status: 500 });
  }
}
