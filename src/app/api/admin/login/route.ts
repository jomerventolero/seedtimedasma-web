import { NextResponse } from "next/server";
import {
  setAdminSessionCookie,
  verifyAdminCredentials,
} from "@/lib/admin-auth";
import { assertSameOrigin, checkRateLimit } from "@/lib/security";

export async function POST(request: Request) {
  const originBlock = assertSameOrigin(request);
  if (originBlock) return originBlock;

  const rateBlock = checkRateLimit(request, "admin-login", 5, 15 * 60_000);
  if (rateBlock) return rateBlock;

  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };

    const email = typeof body.email === "string" ? body.email.trim().slice(0, 160) : "";
    const password = typeof body.password === "string" ? body.password.slice(0, 200) : "";

    if (!email || !password || !verifyAdminCredentials(email, password)) {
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
