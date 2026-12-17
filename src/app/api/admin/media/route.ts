import crypto from "crypto";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getMediaQuota } from "@/lib/content-service";
import { ensureDatabaseSchema, getSql, MEDIA_LIMITS } from "@/lib/db";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const ready = await ensureDatabaseSchema();
    const sql = getSql();
    if (!ready || !sql) {
      return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
    }

    const [assets, mediaQuota] = await Promise.all([
      sql`SELECT id, filename, mime_type, size_bytes, created_at FROM media_assets ORDER BY created_at DESC`,
      getMediaQuota(),
    ]);

    return NextResponse.json({ assets, mediaQuota });
  } catch (error) {
    console.error("Admin media list error:", error);
    return NextResponse.json({ error: "Failed to list media" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Image file is required." },
        { status: 400 }
      );
    }

    if (
      !MEDIA_LIMITS.ALLOWED_MIME_TYPES.includes(
        file.type as (typeof MEDIA_LIMITS.ALLOWED_MIME_TYPES)[number]
      )
    ) {
      return NextResponse.json(
        {
          error: "Unsupported image format. Please upload WebP, JPEG, or PNG.",
        },
        { status: 400 }
      );
    }

    if (file.size <= 0 || file.size > MEDIA_LIMITS.MAX_FILE_BYTES) {
      return NextResponse.json(
        {
          error: `Image exceeds the ${Math.round(
            MEDIA_LIMITS.MAX_FILE_BYTES / 1024
          )} KB per-file limit for the Neon free tier.`,
        },
        { status: 413 }
      );
    }

    const ready = await ensureDatabaseSchema();
    const sql = getSql();
    if (!ready || !sql) {
      return NextResponse.json(
        { error: "Database unavailable." },
        { status: 503 }
      );
    }

    const quota = await getMediaQuota();
    if (quota.count >= MEDIA_LIMITS.MAX_IMAGES) {
      return NextResponse.json(
        {
          error: `Media library limit reached (${MEDIA_LIMITS.MAX_IMAGES} images max on free tier). Delete an unused image first.`,
        },
        { status: 413 }
      );
    }

    if (quota.totalBytes + file.size > MEDIA_LIMITS.MAX_TOTAL_BYTES) {
      return NextResponse.json(
        {
          error: `Total media storage limit reached (${Math.round(
            MEDIA_LIMITS.MAX_TOTAL_BYTES / (1024 * 1024)
          )} MB max on free tier). Delete unused images to free space.`,
        },
        { status: 413 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString("base64");
    const id = crypto.randomUUID();
    const safeFilename = (file.name || "upload.webp").slice(0, 120);

    await sql`
      INSERT INTO media_assets (id, filename, mime_type, size_bytes, data_base64)
      VALUES (${id}, ${safeFilename}, ${file.type}, ${file.size}, ${base64})
    `;

    const updatedQuota = await getMediaQuota();

    return NextResponse.json(
      {
        ok: true,
        id,
        url: `/api/media/${id}`,
        filename: safeFilename,
        mimeType: file.type,
        sizeBytes: file.size,
        mediaQuota: updatedQuota,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Admin media upload error:", error);
    return NextResponse.json(
      { error: "Failed to upload image." },
      { status: 500 }
    );
  }
}
