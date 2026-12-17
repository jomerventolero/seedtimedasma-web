import crypto from "crypto";
import { NextResponse } from "next/server";
import { ensureDatabaseSchema, getSql } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      topic?: string;
      name?: string;
      email?: string;
      phone?: string;
      message?: string;
      visitorAddress?: string;
    };

    const name = body.name?.trim() || "";
    const email = body.email?.trim() || "";
    const message = body.message?.trim() || "";
    const phone = body.phone?.trim() || "";
    const topic = body.topic?.trim() || "general";
    const visitorAddress = body.visitorAddress?.trim() || "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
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
      INSERT INTO connect_submissions (
        id, topic, name, email, phone, message, visitor_address, status
      )
      VALUES (
        ${id},
        ${topic},
        ${name},
        ${email},
        ${phone},
        ${message},
        ${visitorAddress},
        'new'
      )
    `;

    return NextResponse.json({ ok: true, id }, { status: 201 });
  } catch (error) {
    console.error("Connect submission failed:", error);
    return NextResponse.json(
      { error: "Failed to save submission. Please try again." },
      { status: 500 }
    );
  }
}
