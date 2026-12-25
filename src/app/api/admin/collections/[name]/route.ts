import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { createItem } from "@/lib/admin-data";
import { isCollectionName } from "@/lib/admin-schema";

export async function POST(request: Request, ctx: RouteContext<"/api/admin/collections/[name]">) {
  const admin = await requireAdminApi(request);
  if (admin instanceof NextResponse) return admin;
  const { name } = await ctx.params;
  if (!isCollectionName(name)) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const result = await createItem(name, body);
  if (result.errors) return NextResponse.json({ error: "Please fix the highlighted fields.", fields: result.errors }, { status: 422 });
  return NextResponse.json({ ok: true, id: result.id });
}
