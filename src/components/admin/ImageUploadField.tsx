"use client";

import React, { useRef, useState } from "react";
import { ImagePlus, Loader2, Upload } from "lucide-react";
import { compressImageForUpload } from "@/lib/image-compress";

export interface MediaQuotaInfo {
  count: number;
  maxImages: number;
  totalBytes: number;
  maxTotalBytes: number;
  maxFileBytes: number;
}

interface ImageUploadFieldProps {
  label?: string;
  value: string;
  onChange: (url: string) => void;
  quota: MediaQuotaInfo;
  onUploaded?: (newQuota: MediaQuotaInfo) => void;
}

export function ImageUploadField({
  label = "Image",
  value,
  onChange,
  quota,
  onUploaded,
}: ImageUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  const atLimit =
    quota.count >= quota.maxImages || quota.totalBytes >= quota.maxTotalBytes;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError("");
    setInfo("");

    try {
      const compressed = await compressImageForUpload(file);
      const formData = new FormData();
      formData.append("file", compressed);

      const res = await fetch("/api/admin/media", {
        method: "POST",
        body: formData,
      });

      const data = (await res.json()) as {
        url?: string;
        sizeBytes?: number;
        mediaQuota?: MediaQuotaInfo;
        error?: string;
      };

      if (!res.ok || !data.url) {
        throw new Error(data.error || "Upload failed.");
      }

      onChange(data.url);
      if (data.mediaQuota) {
        onUploaded?.(data.mediaQuota);
      }
      const kb = Math.round((data.sizeBytes || compressed.size) / 1024);
      setInfo(`Uploaded (${kb} KB)`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to upload image.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C534A]">
          {label}
        </label>
        <span className="font-mono text-[11px] text-[#5C534A]">
          {quota.count}/{quota.maxImages} imgs &middot;{" "}
          {(quota.totalBytes / (1024 * 1024)).toFixed(1)}/
          {Math.round(quota.maxTotalBytes / (1024 * 1024))} MB
        </span>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#171411]/15 bg-[#12100E]">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={value}
              alt="Preview"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-[#B5ACA0]">
              <ImagePlus className="h-5 w-5" />
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-2">
          <div className="flex flex-wrap gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="image/webp,image/jpeg,image/png"
              onChange={handleFileChange}
              disabled={uploading || atLimit}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={uploading || atLimit}
              className="inline-flex items-center gap-2 rounded-full bg-[#171411] px-4 py-2 text-xs font-medium text-[#FAF7F2] transition-colors hover:bg-[#C86A2B] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {uploading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Upload className="h-3.5 w-3.5" />
              )}
              <span>{uploading ? "Compressing & Uploading..." : "Upload Image (Max 500 KB)"}</span>
            </button>

            {info && (
              <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 font-mono text-[11px] text-emerald-800">
                {info}
              </span>
            )}
          </div>

          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/images/... or https://..."
            className="w-full rounded-xl border border-[#171411]/15 bg-[#FAF7F2] px-3.5 py-2 font-mono text-xs text-[#171411] focus:border-[#C86A2B] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {atLimit && (
        <p className="text-xs text-amber-800">
          Free-tier image limit reached. Delete an unused image in the Media Library or paste an existing URL.
        </p>
      )}
      {error && (
        <p role="alert" className="text-xs text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
