import { NextResponse } from "next/server";
import {
  setAdminSessionCookie,
  verifyAdminCredentials,
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };

    const email = body.email?.trim() || "";
    const password = body.password || "";

    if (!verifyAdminCredentials(email, password)) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    await setAdminSessionCookie(email);
    return NextResponse.json({ ok: true, email });
  } catch {
    return NextResponse.json(
      { error: "Unable to sign in." },
      { status: 400 }
    );
  }
}
