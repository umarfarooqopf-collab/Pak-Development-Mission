import Link from "next/link";
import { Download, Search } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { RESPONSE_TYPES, listResponses, responseCounts, type ResponseType } from "@/lib/responses";
import { RESPONSE_STATUSES, STATUS_LABELS } from "@/lib/validation";
import { ResponseList, type ResponseItem } from "@/components/admin/response-list";
import { inputCls } from "@/components/admin/styles";
import { formatWhen } from "./format";

type Search = { q?: string; status?: string; from?: string; to?: string };

const s = (v: unknown) => (v == null ? "" : String(v));

export async function ResponsesView({ type, searchParams }: { type: ResponseType; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireAdmin();
  const raw = await searchParams;
  const f: Search = {
    q: s(raw.q).slice(0, 100),
    status: s(raw.status),
    from: s(raw.from),
    to: s(raw.to),
  };
  const [rows, counts] = await Promise.all([listResponses(type, f), responseCounts(type)]);

  const items: ResponseItem[] = rows.map((r) => ({
    id: r.id,
    status: r.status,
    name: s(r.name),
    email: s(r.email),
    phone: s(r.phone),
    when: formatWhen(s(r.created_at)),
    heading: type === "volunteers" ? [s(r.interest), s(r.city)].filter(Boolean).join(" · ") : s(r.subject) || s(r.message).slice(0, 80),
    details:
      type === "volunteers"
        ? [
            { label: "City", value: s(r.city) },
            { label: "Interest", value: s(r.interest) },
            { label: "Availability", value: s(r.availability) },
            { label: "Received", value: formatWhen(s(r.created_at)) },
          ]
        : [
            { label: "Subject", value: s(r.subject) },
            { label: "Received", value: formatWhen(s(r.created_at)) },
          ],
    message: s(r.message),
    notes: s(r.admin_notes),
  }));

  const qs = new URLSearchParams(Object.entries(f).filter(([, v]) => v) as [string, string][]).toString();
  const label = RESPONSE_TYPES[type].label;
  const filtered = Boolean(qs);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-pdm-dark">{label}</h1>
          <p className="text-gray-500 mt-1 text-sm">
            {counts.total} total · {counts.new} new · {counts.reviewed} reviewed · {counts.replied} replied
          </p>
        </div>
        <a href={`/api/admin/responses/${type}/export${qs ? `?${qs}` : ""}`} className="inline-flex items-center gap-2 bg-pdm-blue text-white text-sm font-semibold px-4 py-2.5 rounded-lg shadow hover:bg-pdm-blue/90">
          <Download size={16} /> Export CSV{filtered ? " (filtered)" : ""}
        </a>
      </div>

      <form className="bg-white rounded-2xl border border-gray-200 p-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_10rem_10rem_10rem_auto] items-end" role="search">
        <div>
          <label htmlFor="q" className="block text-xs font-medium text-gray-600 mb-1">Search</label>
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input id="q" name="q" defaultValue={f.q} placeholder="Name, email, phone, text…" className={`${inputCls} pl-9`} />
          </div>
        </div>
        <div>
          <label htmlFor="status" className="block text-xs font-medium text-gray-600 mb-1">Status</label>
          <select id="status" name="status" defaultValue={f.status} className={inputCls}>
            <option value="">All</option>
            {RESPONSE_STATUSES.map((st) => (
              <option key={st} value={st}>{STATUS_LABELS[st]}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="from" className="block text-xs font-medium text-gray-600 mb-1">From</label>
          <input id="from" name="from" type="date" defaultValue={f.from} className={inputCls} />
        </div>
        <div>
          <label htmlFor="to" className="block text-xs font-medium text-gray-600 mb-1">To</label>
          <input id="to" name="to" type="date" defaultValue={f.to} className={inputCls} />
        </div>
        <div className="flex gap-2">
          <button type="submit" className="bg-pdm-green text-white text-sm font-semibold px-4 py-2.5 rounded-lg">Filter</button>
          {filtered && (
            <Link href={`/admin/${type}`} className="text-sm text-gray-600 px-3 py-2.5 rounded-lg hover:bg-gray-100">Clear</Link>
          )}
        </div>
      </form>

      <p className="text-sm text-gray-500">{items.length === rows.length && rows.length === 2000 ? "Showing the latest 2000 entries." : `${items.length} shown`}</p>
      <ResponseList type={type} items={items} />
    </div>
  );
}
