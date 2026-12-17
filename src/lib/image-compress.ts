export const CLIENT_COMPRESS_TARGET_BYTES = 480 * 1024;
const MAX_DIMENSION = 1280;

export async function compressImageForUpload(file: File): Promise<File> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Please select an image file (WebP, JPEG, or PNG).");
  }

  // If already small enough and in supported format, keep as-is
  if (
    file.size <= CLIENT_COMPRESS_TARGET_BYTES &&
    ["image/webp", "image/jpeg", "image/png"].includes(file.type)
  ) {
    return file;
  }

  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_DIMENSION / Math.max(bitmap.width, bitmap.height));
  const targetWidth = Math.max(1, Math.round(bitmap.width * scale));
  const targetHeight = Math.max(1, Math.round(bitmap.height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = targetWidth;
  canvas.height = targetHeight;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    throw new Error("Unable to initialize image compression canvas.");
  }

  ctx.drawImage(bitmap, 0, 0, targetWidth, targetHeight);
  bitmap.close();

  const tryEncode = (mime: string, quality: number): Promise<Blob | null> =>
    new Promise((resolve) => canvas.toBlob(resolve, mime, quality));

  const qualities = [0.82, 0.68, 0.55, 0.42];
  const mimes = ["image/webp", "image/jpeg"];

  for (const mime of mimes) {
    for (const quality of qualities) {
      const blob = await tryEncode(mime, quality);
      if (blob && blob.size > 0 && blob.size <= CLIENT_COMPRESS_TARGET_BYTES) {
        const ext = mime === "image/webp" ? "webp" : "jpg";
        const baseName = file.name.replace(/\.[^/.]+$/, "") || "upload";
        return new File([blob], `${baseName}.${ext}`, { type: mime });
      }
    }
  }

  // Return lowest quality attempt if still above target so server enforces exact cap cleanly
  const fallbackBlob = await tryEncode("image/webp", 0.4);
  if (!fallbackBlob) {
    throw new Error("Failed to compress image.");
  }
  const baseName = file.name.replace(/\.[^/.]+$/, "") || "upload";
  return new File([fallbackBlob], `${baseName}.webp`, { type: "image/webp" });
}
