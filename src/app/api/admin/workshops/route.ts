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

    const numberLabel = body.number_label?.trim() || "05";
    const title = body.title?.trim() || "";
    const subtitle = body.subtitle?.trim() || "Worship Training";
    const description = body.description?.trim() || "";
    const imageUrl = sanitizeSafeUrl(body.image_url, "/images/guitar.jpg");
    const imageAlt = body.image_alt?.trim() || title;
    const focusAreas = Array.isArray(body.focus_areas)
      ? body.focus_areas.map((s) => String(s).trim()).filter(Boolean)
      : [];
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
      INSERT INTO church_workshops (
        id, number_label, title, subtitle, description, image_url, image_alt,
        focus_areas, sort_order, published
      )
      VALUES (
        ${id}, ${numberLabel}, ${title}, ${subtitle}, ${description}, ${imageUrl}, ${imageAlt},
        ${JSON.stringify(focusAreas)}::jsonb, ${sortOrder}, ${published}
      )
      RETURNING id, number_label, title, subtitle, description, image_url, image_alt,
                focus_areas, sort_order, published, created_at
    `;

    revalidatePublicPages(["/workshops"]);
    return NextResponse.json({ item: rows[0] }, { status: 201 });
  } catch (error) {
    console.error("Create workshop failed:", error);
    return NextResponse.json({ error: "Failed to create workshop." }, { status: 500 });
  }
}
