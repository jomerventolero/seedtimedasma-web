import crypto from "crypto";
import { NextResponse } from "next/server";
import { ensureDatabaseSchema, getSql } from "@/lib/db";
import {
  assertSameOrigin,
  checkRateLimit,
  isValidEmail,
} from "@/lib/security";

export async function POST(request: Request) {
  const originBlock = assertSameOrigin(request);
  if (originBlock) return originBlock;

  const rateBlock = checkRateLimit(request, "connect", 5, 10 * 60_000);
  if (rateBlock) return rateBlock;

  try {
    const body = (await request.json()) as {
      topic?: string;
      name?: string;
      email?: string;
      phone?: string;
      message?: string;
      visitorAddress?: string;
      website?: string; // honeypot
    };

    // Silently accept bot submissions that fill the hidden honeypot field
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true }, { status: 201 });
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const topic = typeof body.topic === "string" ? body.topic.trim() || "general" : "general";
    const visitorAddress =
      typeof body.visitorAddress === "string" ? body.visitorAddress.trim() : "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (
      name.length > 120 ||
      email.length > 160 ||
      phone.length > 40 ||
      topic.length > 60 ||
      message.length > 2000 ||
      visitorAddress.length > 300
    ) {
      return NextResponse.json(
        { error: "One or more fields exceed the allowed character length." },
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
