import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { execute, query } from "@/lib/db";
import { createSession, requireAdminApi } from "@/lib/auth";

export async function POST(request: Request) {
  const admin = await requireAdminApi(request);
  if (admin instanceof NextResponse) return admin;
  const body = await request.json().catch(() => ({}));
  const current = String(body.current ?? "");
  const next = String(body.next ?? "");
  if (next.length < 10 || next.length > 200) {
    return NextResponse.json({ error: "The new password must be 10 to 200 characters long." }, { status: 422 });
  }
  const rows = await query<{ password_hash: string }>("SELECT password_hash FROM admins WHERE id = ?", [admin.id]);
  if (!rows[0] || !(await bcrypt.compare(current, rows[0].password_hash))) {
    return NextResponse.json({ error: "Your current password is incorrect." }, { status: 401 });
  }
  await execute("UPDATE admins SET password_hash = ? WHERE id = ?", [await bcrypt.hash(next, 12), admin.id]);
  // Sign out every other device, then start a fresh session here.
  await execute("DELETE FROM admin_sessions WHERE admin_id = ?", [admin.id]);
  await createSession(admin.id);
  return NextResponse.json({ ok: true });
}
