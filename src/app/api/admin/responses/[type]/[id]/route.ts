import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { deleteResponse, isResponseType, updateResponse } from "@/lib/responses";

type Ctx = RouteContext<"/api/admin/responses/[type]/[id]">;

async function target(ctx: Ctx) {
  const { type, id } = await ctx.params;
  const num = Number(id);
  return isResponseType(type) && Number.isInteger(num) && num > 0 ? { type, id: num } : null;
}

export async function PATCH(request: Request, ctx: Ctx) {
  const admin = await requireAdminApi(request);
  if (admin instanceof NextResponse) return admin;
  const t = await target(ctx);
  if (!t) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const body = await request.json().catch(() => ({}));
  const ok = await updateResponse(t.type, t.id, { status: body.status, admin_notes: body.admin_notes });
  return ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "Could not update this entry." }, { status: 422 });
}

export async function DELETE(request: Request, ctx: Ctx) {
  const admin = await requireAdminApi(request);
  if (admin instanceof NextResponse) return admin;
  const t = await target(ctx);
  if (!t) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const ok = await deleteResponse(t.type, t.id);
  return ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "Not found" }, { status: 404 });
}
