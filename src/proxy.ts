import { NextResponse, type NextRequest } from "next/server";

// First line of defence only: requests without a session cookie are turned away
// before any admin code runs. Every admin page and API still verifies the
// session against the database on the server.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasCookie = Boolean(request.cookies.get("pdm_admin")?.value);
  if (hasCookie) return NextResponse.next();

  if (pathname.startsWith("/api/admin/")) {
    if (pathname === "/api/admin/login") return NextResponse.next();
    return NextResponse.json({ error: "Please log in again." }, { status: 401 });
  }
  // /admin itself shows the login form; deeper admin pages go back to it.
  if (pathname !== "/admin") return NextResponse.redirect(new URL("/admin", request.url));
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path+", "/api/admin/:path*"],
};
