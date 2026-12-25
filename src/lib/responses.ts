import "server-only";
import { execute, query } from "./db";
import { RESPONSE_STATUSES, type ResponseStatus } from "./validation";

// Volunteer applications and contact messages, as seen in the admin panel.

export const RESPONSE_TYPES = {
  volunteers: {
    table: "volunteers",
    label: "Volunteers",
    search: ["name", "email", "phone", "city", "interest", "message"],
    csv: ["id", "created_at", "status", "name", "email", "phone", "city", "interest", "availability", "message", "admin_notes"],
  },
  messages: {
    table: "contact_messages",
    label: "Messages",
    search: ["name", "email", "phone", "subject", "message"],
    csv: ["id", "created_at", "status", "name", "email", "phone", "subject", "message", "admin_notes"],
  },
} as const;

export type ResponseType = keyof typeof RESPONSE_TYPES;
export type ResponseRow = Record<string, string | number | null> & { id: number; status: ResponseStatus; created_at: string };
export type ResponseFilters = { q?: string; status?: string; from?: string; to?: string };

export const isResponseType = (v: string): v is ResponseType => Object.hasOwn(RESPONSE_TYPES, v);
export const isStatus = (v: unknown): v is ResponseStatus => (RESPONSE_STATUSES as readonly unknown[]).includes(v);
const isDate = (v?: string) => Boolean(v && /^\d{4}-\d{2}-\d{2}$/.test(v));

export async function listResponses(type: ResponseType, f: ResponseFilters = {}): Promise<ResponseRow[]> {
  const def = RESPONSE_TYPES[type];
  const where: string[] = [];
  const params: unknown[] = [];
  const q = (f.q ?? "").trim().slice(0, 100);
  if (q) {
    const like = `%${q.replace(/[\\%_]/g, (c) => `\\${c}`)}%`;
    where.push(`(${def.search.map((c) => `${c} LIKE ?`).join(" OR ")})`);
    params.push(...def.search.map(() => like));
  }
  if (isStatus(f.status)) {
    where.push("status = ?");
    params.push(f.status);
  }
  // Dates are entered in Pakistan time (UTC+5); rows are stored in UTC.
  if (isDate(f.from)) {
    where.push("created_at >= (? - INTERVAL 5 HOUR)");
    params.push(`${f.from} 00:00:00`);
  }
  if (isDate(f.to)) {
    where.push("created_at < (? + INTERVAL 1 DAY - INTERVAL 5 HOUR)");
    params.push(`${f.to} 00:00:00`);
  }
  const sql = `SELECT * FROM ${def.table} ${where.length ? `WHERE ${where.join(" AND ")}` : ""} ORDER BY created_at DESC, id DESC LIMIT 2000`;
  const rows = await query<ResponseRow>(sql, params);
  // Never pass the IP hash or import ids to the browser.
  return rows.map((r) => {
    const out: ResponseRow = { ...r, id: Number(r.id) };
    delete out.ip_hash;
    delete out.legacy_id;
    return out;
  });
}

export async function responseCounts(type: ResponseType): Promise<Record<ResponseStatus | "total", number>> {
  const rows = await query<{ status: string; n: number }>(`SELECT status, COUNT(*) AS n FROM ${RESPONSE_TYPES[type].table} GROUP BY status`);
  const out = { total: 0, new: 0, reviewed: 0, replied: 0 };
  for (const r of rows) {
    const n = Number(r.n);
    out.total += n;
    if (isStatus(r.status)) out[r.status] += n;
  }
  return out;
}

export async function updateResponse(type: ResponseType, id: number, input: { status?: unknown; admin_notes?: unknown }) {
  const sets: string[] = [];
  const params: unknown[] = [];
  if (input.status !== undefined) {
    if (!isStatus(input.status)) return false;
    sets.push("status = ?");
    params.push(input.status);
  }
  if (input.admin_notes !== undefined) {
    sets.push("admin_notes = ?");
    params.push(String(input.admin_notes ?? "").slice(0, 5000));
  }
  if (!sets.length) return false;
  const result = await execute(`UPDATE ${RESPONSE_TYPES[type].table} SET ${sets.join(", ")} WHERE id = ?`, [...params, id]);
  return result.affectedRows > 0;
}

export async function deleteResponse(type: ResponseType, id: number) {
  const result = await execute(`DELETE FROM ${RESPONSE_TYPES[type].table} WHERE id = ?`, [id]);
  return result.affectedRows > 0;
}

/** CSV with a UTF-8 BOM (so Excel shows Urdu names correctly) and formula-injection protection. */
export function toCsv(type: ResponseType, rows: ResponseRow[]): string {
  const cols = RESPONSE_TYPES[type].csv;
  const cell = (v: unknown) => {
    let s = v == null ? "" : String(v);
    if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
    return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const lines = [cols.join(","), ...rows.map((r) => cols.map((c) => cell(r[c])).join(","))];
  return `\uFEFF${lines.join("\r\n")}\r\n`;
}
