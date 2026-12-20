import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getMediaQuota } from "@/lib/content-service";
import { ensureDatabaseSchema, getSql } from "@/lib/db";
import { assertSameOrigin } from "@/lib/security";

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

    await sql`DELETE FROM media_assets WHERE id = ${id}`;
    const mediaQuota = await getMediaQuota();

    return NextResponse.json({ ok: true, mediaQuota });
  } catch (error) {
    console.error("Admin media delete error:", error);
    return NextResponse.json({ error: "Failed to delete media" }, { status: 500 });
  }
}
