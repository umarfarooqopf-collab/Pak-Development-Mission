import "server-only";
import { cache } from "react";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { NextResponse } from "next/server";
import { execute, query } from "./db";
import { sameOrigin } from "./security";

export const SESSION_COOKIE = "pdm_admin";
const SESSION_DAYS = 7;

export type Admin = { id: number; email: string; name: string };

const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

export async function createSession(adminId: number) {
  const token = randomBytes(32).toString("base64url");
  const expires = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  await execute("INSERT INTO admin_sessions (token_hash, admin_id, expires_at) VALUES (?, ?, ?)", [
    hashToken(token),
    adminId,
    expires.toISOString().slice(0, 19).replace("T", " "),
  ]);
  await execute("UPDATE admins SET last_login_at = UTC_TIMESTAMP() WHERE id = ?", [adminId]);
  await execute("DELETE FROM admin_sessions WHERE expires_at < UTC_TIMESTAMP()").catch(() => {});
  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires,
  });
}

/** The logged-in admin, checked against the database, or null. Cached per request. */
export const getSession = cache(async (): Promise<Admin | null> => {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    const rows = await query<Admin>(
      `SELECT a.id, a.email, a.name FROM admin_sessions s JOIN admins a ON a.id = s.admin_id
       WHERE s.token_hash = ? AND s.expires_at > UTC_TIMESTAMP()`,
      [hashToken(token)],
    );
    return rows[0] ? { id: Number(rows[0].id), email: rows[0].email, name: rows[0].name } : null;
  } catch {
    return null;
  }
});

export async function destroySession() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) await execute("DELETE FROM admin_sessions WHERE token_hash = ?", [hashToken(token)]).catch(() => {});
  jar.delete(SESSION_COOKIE);
}

/** For admin pages: sends visitors without a valid session to the login at /admin. */
export async function requireAdmin(): Promise<Admin> {
  const admin = await getSession();
  if (!admin) redirect("/admin");
  return admin;
}

/** For admin API routes: returns the admin, or an error response to send back. */
export async function requireAdminApi(request: Request): Promise<Admin | NextResponse> {
  if (request.method !== "GET" && !sameOrigin(request.headers)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const admin = await getSession();
  if (!admin) return NextResponse.json({ error: "Please log in again." }, { status: 401 });
  return admin;
}
