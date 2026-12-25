import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { query } from "@/lib/db";
import { createSession } from "@/lib/auth";
import { allowRate, clientIp, hashIp, sameOrigin } from "@/lib/security";

// Compared against when the email is unknown, so response time does not reveal which emails exist.
const DUMMY_HASH = "$2b$12$VrLOKEG7rJGKUicbT8308ecaOzdwa.1QoHHR0TZwJPVaR.N7dcxIm";

export async function POST(request: Request) {
  if (!sameOrigin(request.headers)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  let body: { email?: unknown; password?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const email = String(body.email ?? "").trim().toLowerCase().slice(0, 190);
  const password = String(body.password ?? "").slice(0, 200);
  if (!email || !password) return NextResponse.json({ error: "Enter your email and password." }, { status: 400 });

  try {
    if (!(await allowRate("login", hashIp(clientIp(request.headers)), 10, 15 * 60))) {
      return NextResponse.json({ error: "Too many login attempts. Please wait 15 minutes and try again." }, { status: 429 });
    }
    const rows = await query<{ id: number; password_hash: string }>("SELECT id, password_hash FROM admins WHERE email = ?", [email]);
    const ok = await bcrypt.compare(password, rows[0]?.password_hash ?? DUMMY_HASH);
    if (!rows[0] || !ok) return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });
    await createSession(Number(rows[0].id));
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[pdm] Login failed", err);
    return NextResponse.json({ error: "Login is unavailable right now. Check the database connection." }, { status: 503 });
  }
}
