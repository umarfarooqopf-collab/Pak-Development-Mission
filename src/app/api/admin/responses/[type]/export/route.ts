import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { isResponseType, listResponses, toCsv } from "@/lib/responses";

// CSV export of the same list the admin sees, with the same search and filters.
export async function GET(request: Request, ctx: RouteContext<"/api/admin/responses/[type]/export">) {
  const admin = await requireAdminApi(request);
  if (admin instanceof NextResponse) return admin;
  const { type } = await ctx.params;
  if (!isResponseType(type)) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const url = new URL(request.url);
  const rows = await listResponses(type, {
    q: url.searchParams.get("q") ?? "",
    status: url.searchParams.get("status") ?? "",
    from: url.searchParams.get("from") ?? "",
    to: url.searchParams.get("to") ?? "",
  });
  const date = new Date().toISOString().slice(0, 10);
  return new Response(toCsv(type, rows), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="pdm-${type}-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
