import { query } from "@/lib/db";

// Serves images and PDFs uploaded from the admin panel (stored in MySQL so they
// survive redeploys). URL form: /media/<id>-<name>.<ext>
export async function GET(_request: Request, ctx: RouteContext<"/media/[file]">) {
  const { file } = await ctx.params;
  const id = Number.parseInt(file, 10);
  if (!Number.isInteger(id) || id <= 0) return new Response("Not found", { status: 404 });
  try {
    const rows = await query<{ mime: string; data: Buffer; filename: string }>("SELECT mime, data, filename FROM media WHERE id = ?", [id]);
    const row = rows[0];
    if (!row) return new Response("Not found", { status: 404 });
    return new Response(new Uint8Array(row.data), {
      headers: {
        "Content-Type": row.mime,
        "Cache-Control": "public, max-age=31536000, immutable",
        "Content-Disposition": `inline; filename="${row.filename.replace(/[^\w.-]/g, "_")}"`,
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Not available", { status: 503 });
  }
}
