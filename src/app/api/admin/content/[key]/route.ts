import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { saveContent } from "@/lib/admin-data";

export async function PUT(request: Request, ctx: RouteContext<"/api/admin/content/[key]">) {
  const admin = await requireAdminApi(request);
  if (admin instanceof NextResponse) return admin;
  const { key } = await ctx.params;
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const { errors } = await saveContent(key, body);
  if (errors) return NextResponse.json({ error: "Please fix the highlighted fields.", fields: errors }, { status: 422 });
  return NextResponse.json({ ok: true });
}
