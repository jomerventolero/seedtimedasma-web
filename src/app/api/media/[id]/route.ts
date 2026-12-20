import { NextResponse } from "next/server";
import { ensureDatabaseSchema, getSql } from "@/lib/db";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const ready = await ensureDatabaseSchema();
    const sql = getSql();

    if (!ready || !sql) {
      return new NextResponse("Service unavailable", { status: 503 });
    }

    const rows = await sql`
      SELECT mime_type, data_base64
      FROM media_assets
      WHERE id = ${id}
      LIMIT 1
    `;

    if (!rows.length) {
      return new NextResponse("Not found", { status: 404 });
    }

    const mimeType = String(rows[0].mime_type);
    const buffer = Buffer.from(String(rows[0].data_base64), "base64");

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": mimeType,
        "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("Media fetch error:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
