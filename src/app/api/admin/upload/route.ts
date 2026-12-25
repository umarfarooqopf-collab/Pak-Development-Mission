import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { execute } from "@/lib/db";

const MAX_IMAGE = 8 * 1024 * 1024;
const MAX_PDF = 12 * 1024 * 1024;

/** Detects the real file type from its first bytes instead of trusting the browser. */
function sniff(buf: Buffer): { mime: string; ext: string } | null {
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return { mime: "image/jpeg", ext: "jpg" };
  if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return { mime: "image/png", ext: "png" };
  if (buf.subarray(0, 4).toString("latin1") === "RIFF" && buf.subarray(8, 12).toString("latin1") === "WEBP") return { mime: "image/webp", ext: "webp" };
  if (buf.subarray(0, 6).toString("latin1").startsWith("GIF8")) return { mime: "image/gif", ext: "gif" };
  if (buf.subarray(0, 5).toString("latin1") === "%PDF-") return { mime: "application/pdf", ext: "pdf" };
  return null;
}

/** Shrinks large photos to 2000px WebP so pages stay fast. Falls back to the original if sharp is unavailable. */
async function optimize(buf: Buffer, type: { mime: string; ext: string }) {
  if (!type.mime.startsWith("image/") || type.mime === "image/gif") return { buf, type };
  try {
    const sharp = (await import("sharp")).default;
    const out = await sharp(buf).rotate().resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
    return { buf: out, type: { mime: "image/webp", ext: "webp" } };
  } catch {
    return { buf, type };
  }
}

export async function POST(request: Request) {
  const admin = await requireAdminApi(request);
  if (admin instanceof NextResponse) return admin;
  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "Choose a file to upload." }, { status: 400 });
  if (file.size > MAX_PDF) return NextResponse.json({ error: "The file is too large (maximum 12 MB)." }, { status: 413 });

  const raw = Buffer.from(await file.arrayBuffer());
  const detected = sniff(raw);
  if (!detected) return NextResponse.json({ error: "Only JPG, PNG, WebP, GIF images and PDF files can be uploaded." }, { status: 415 });
  if (detected.mime !== "application/pdf" && raw.length > MAX_IMAGE) {
    return NextResponse.json({ error: "Images can be at most 8 MB." }, { status: 413 });
  }

  const { buf, type } = await optimize(raw, detected);
  const base = file.name.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "file";
  const filename = `${base}.${type.ext}`;
  try {
    const result = await execute("INSERT INTO media (filename, mime, size_bytes, data) VALUES (?, ?, ?, ?)", [filename, type.mime, buf.length, buf]);
    return NextResponse.json({ ok: true, url: `/media/${result.insertId}-${filename}` });
  } catch (err) {
    console.error("[pdm] Upload failed", err);
    return NextResponse.json({ error: "The file could not be saved. It may be larger than the database allows." }, { status: 500 });
  }
}
