import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { deleteItem, updateItem } from "@/lib/admin-data";
import { isCollectionName } from "@/lib/admin-schema";

type Ctx = RouteContext<"/api/admin/collections/[name]/[id]">;

async function target(ctx: Ctx) {
  const { name, id } = await ctx.params;
  const num = Number(id);
  return isCollectionName(name) && Number.isInteger(num) && num > 0 ? { name, id: num } : null;
}

export async function PUT(request: Request, ctx: Ctx) {
  const admin = await requireAdminApi(request);
  if (admin instanceof NextResponse) return admin;
  const t = await target(ctx);
  if (!t) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const { errors } = await updateItem(t.name, t.id, body);
  if (errors) return NextResponse.json({ error: errors._ ?? "Please fix the highlighted fields.", fields: errors }, { status: 422 });
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request, ctx: Ctx) {
  const admin = await requireAdminApi(request);
  if (admin instanceof NextResponse) return admin;
  const t = await target(ctx);
  if (!t) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const ok = await deleteItem(t.name, t.id);
  return ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "Not found" }, { status: 404 });
}
