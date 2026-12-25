import { NextResponse } from "next/server";
import { pingDb } from "@/lib/db";

// Health check: reports only whether the database is reachable, nothing else.
export async function GET() {
  const connected = await pingDb();
  return NextResponse.json(
    { database: connected ? "connected" : "disconnected" },
    { status: connected ? 200 : 503, headers: { "Cache-Control": "no-store" } },
  );
}
