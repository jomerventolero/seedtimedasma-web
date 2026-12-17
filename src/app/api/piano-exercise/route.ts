import crypto from "crypto";
import { NextResponse } from "next/server";
import { ensureDatabaseSchema, getSql } from "@/lib/db";

const SCALE_FIELDS = [
  "c_answer",
  "g_answer",
  "d_answer",
  "a_answer",
  "e_answer",
  "b_answer",
  "fs_answer",
  "cs_answer",
  "f_answer",
  "bb_answer",
  "eb_answer",
  "ab_answer",
] as const;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const studentName =
      typeof body.name === "string" ? body.name.trim() : "";

    if (!studentName) {
      return NextResponse.json(
        { error: "Student name is required." },
        { status: 400 }
      );
    }

    const answers: Record<string, string> = {};
    for (const field of SCALE_FIELDS) {
      const value = body[field];
      answers[field] = typeof value === "string" ? value.trim() : "";
    }

    const ready = await ensureDatabaseSchema();
    const sql = getSql();
    if (!ready || !sql) {
      return NextResponse.json(
        { error: "Database connection is not configured." },
        { status: 503 }
      );
    }

    const id = crypto.randomUUID();
    await sql`
      INSERT INTO piano_exercise_submissions (id, student_name, answers)
      VALUES (${id}, ${studentName}, ${JSON.stringify(answers)}::jsonb)
    `;

    return NextResponse.json({ ok: true, id }, { status: 201 });
  } catch (error) {
    console.error("Piano exercise submission failed:", error);
    return NextResponse.json(
      { error: "Failed to submit exercise." },
      { status: 500 }
    );
  }
}
