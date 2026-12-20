import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { ensureDatabaseSchema, getSql } from "@/lib/db";
import { assertSameOrigin } from "@/lib/security";

const ALLOWED_STATUSES = ["new", "read", "replied", "archived"] as const;

export async function PATCH(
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
    const body = (await request.json()) as { status?: string };
    const status = body.status?.trim() || "";

    if (!ALLOWED_STATUSES.includes(status as (typeof ALLOWED_STATUSES)[number])) {
      return NextResponse.json({ error: "Invalid status." }, { status: 400 });
    }

    const ready = await ensureDatabaseSchema();
    const sql = getSql();
    if (!ready || !sql) {
      return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
    }

    const rows = await sql`
      UPDATE connect_submissions
      SET status = ${status}
      WHERE id = ${id}
      RETURNING id, topic, name, email, phone, message, visitor_address, status, created_at
    `;

    if (!rows.length) {
      return NextResponse.json({ error: "Submission not found." }, { status: 404 });
    }

    return NextResponse.json({ item: rows[0] });
  } catch (error) {
    console.error("Update submission status failed:", error);
    return NextResponse.json({ error: "Failed to update submission." }, { status: 500 });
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
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type") || "connect";

    const ready = await ensureDatabaseSchema();
    const sql = getSql();
    if (!ready || !sql) {
      return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
    }

    if (type === "piano") {
      await sql`DELETE FROM piano_exercise_submissions WHERE id = ${id}`;
    } else {
      await sql`DELETE FROM connect_submissions WHERE id = ${id}`;
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Delete submission failed:", error);
    return NextResponse.json({ error: "Failed to delete submission." }, { status: 500 });
  }
}
