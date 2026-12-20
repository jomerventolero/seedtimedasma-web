import crypto from "crypto";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getMediaQuota } from "@/lib/content-service";
import { ensureDatabaseSchema, getSql, MEDIA_LIMITS } from "@/lib/db";
import {
  assertSameOrigin,
  detectImageMimeFromMagicBytes,
} from "@/lib/security";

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
  const originBlock = assertSameOrigin(request);
  if (originBlock) return originBlock;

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

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Verify real binary magic bytes instead of trusting client-supplied file.type
    const verifiedMime = detectImageMimeFromMagicBytes(buffer);
    if (!verifiedMime) {
      return NextResponse.json(
        {
          error: "Invalid or unsupported image file. Only genuine WebP, JPEG, or PNG images are allowed.",
        },
        { status: 400 }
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

    if (quota.totalBytes + buffer.length > MEDIA_LIMITS.MAX_TOTAL_BYTES) {
      return NextResponse.json(
        {
          error: `Total media storage limit reached (${Math.round(
            MEDIA_LIMITS.MAX_TOTAL_BYTES / (1024 * 1024)
          )} MB max on free tier). Delete unused images to free space.`,
        },
        { status: 413 }
      );
    }

    const base64 = buffer.toString("base64");
    const id = crypto.randomUUID();
    const safeFilename = (file.name || "upload.webp").replace(/[^\w.\- ]/g, "").slice(0, 120) || "upload.webp";

    await sql`
      INSERT INTO media_assets (id, filename, mime_type, size_bytes, data_base64)
      VALUES (${id}, ${safeFilename}, ${verifiedMime}, ${buffer.length}, ${base64})
    `;

    const updatedQuota = await getMediaQuota();

    return NextResponse.json(
      {
        ok: true,
        id,
        url: `/api/media/${id}`,
        filename: safeFilename,
        mimeType: verifiedMime,
        sizeBytes: buffer.length,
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
