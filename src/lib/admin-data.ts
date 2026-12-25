import "server-only";
import { execute, query } from "./db";
import { clearContentCache } from "./content";
import { defaultContent, type ContentKey } from "./site-defaults";
import { COLLECTIONS, getContentSectionDef, type CollectionName, type Field } from "./admin-schema";

type Errors = Record<string, string>;

/** Links and image paths may only be site paths ("/...") or http(s) addresses. */
export function isSafeUrl(v: string) {
  if (v === "") return true;
  if (v.startsWith("/") && !v.startsWith("//") && !v.startsWith("/\\")) return true;
  try {
    const u = new URL(v);
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}

const MAX_LIST_ITEMS = 60;

/** Cleans one value for a field. Returns the clean value, or an error message. */
export function cleanField(field: Field, raw: unknown): { value?: unknown; error?: string } {
  switch (field.type) {
    case "checkbox":
      return { value: raw === true || raw === 1 || raw === "1" || raw === "true" ? 1 : 0 };
    case "number": {
      const n = Number(raw ?? 0);
      return Number.isFinite(n) ? { value: Math.max(-100000, Math.min(100000, Math.round(n))) } : { error: "Enter a number." };
    }
    case "date": {
      const s = String(raw ?? "").trim();
      if (!s) return field.required ? { error: "Choose a date." } : { value: null };
      return /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s)) ? { value: s } : { error: "Enter a valid date." };
    }
    case "select": {
      const s = String(raw ?? "");
      return field.options?.some((o) => o.value === s) ? { value: s } : { error: "Choose an option." };
    }
    case "stringList":
    case "imageList": {
      const arr = Array.isArray(raw) ? raw : [];
      const out = arr.map((x) => String(x ?? "").trim()).filter(Boolean).slice(0, MAX_LIST_ITEMS);
      if (field.type === "imageList" && out.some((x) => !isSafeUrl(x))) return { error: "One of the images has an invalid address." };
      if (out.some((x) => x.length > (field.max ?? 500))) return { error: `Each entry can be at most ${field.max ?? 500} characters.` };
      return { value: out };
    }
    case "list": {
      const arr = Array.isArray(raw) ? raw.slice(0, MAX_LIST_ITEMS) : [];
      const items: Record<string, unknown>[] = [];
      for (let i = 0; i < arr.length; i++) {
        const { data, errors } = cleanObject(field.fields ?? [], (arr[i] ?? {}) as Record<string, unknown>);
        const first = Object.entries(errors)[0];
        if (first) return { error: `Item ${i + 1}: ${first[1]}` };
        items.push(data);
      }
      return { value: items };
    }
    default: {
      const s = String(raw ?? "").trim();
      if (field.required && !s) return { error: "This field is required." };
      const max = field.max ?? (field.type === "textarea" ? 5000 : 500);
      if (s.length > max) return { error: `Keep this under ${max} characters.` };
      if ((field.type === "image" || field.type === "file" || field.type === "url") && !isSafeUrl(s)) {
        return { error: "Enter a site path starting with / or a full https:// address." };
      }
      return { value: s };
    }
  }
}

export function cleanObject(fields: Field[], raw: Record<string, unknown>) {
  const data: Record<string, unknown> = {};
  const errors: Errors = {};
  for (const f of fields) {
    const { value, error } = cleanField(f, raw?.[f.name]);
    if (error) errors[f.name] = error;
    else data[f.name] = value;
  }
  return { data, errors };
}

// ---------- Site content sections ----------

export async function getAdminContent(key: string): Promise<Record<string, unknown> | null> {
  if (!getContentSectionDef(key)) return null;
  const base = structuredClone(defaultContent[key as ContentKey]) as Record<string, unknown>;
  const rows = await query<{ value_json: string }>("SELECT value_json FROM site_content WHERE content_key = ?", [key]);
  if (rows[0]) {
    try {
      Object.assign(base, JSON.parse(rows[0].value_json));
    } catch {
      /* fall back to defaults */
    }
  }
  return base;
}

export async function saveContent(key: string, raw: Record<string, unknown>): Promise<{ errors?: Errors }> {
  const def = getContentSectionDef(key);
  if (!def) return { errors: { _: "Unknown section." } };
  const { data, errors } = cleanObject(def.fields, raw);
  if (Object.keys(errors).length) return { errors };
  await execute(
    "INSERT INTO site_content (content_key, value_json) VALUES (?, ?) ON DUPLICATE KEY UPDATE value_json = VALUES(value_json)",
    [key, JSON.stringify(data)],
  );
  clearContentCache();
  return {};
}

// ---------- Collections (projects, team, gallery, news) ----------

function slugify(s: string) {
  return (
    s
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 150) || "item"
  );
}

async function uniqueSlug(table: string, wanted: string, exceptId = 0) {
  const base = slugify(wanted);
  for (let i = 1; i < 200; i++) {
    const slug = i === 1 ? base : `${base}-${i}`;
    const rows = await query(`SELECT id FROM ${table} WHERE slug = ? AND id <> ?`, [slug, exceptId]);
    if (!rows.length) return slug;
  }
  return `${base}-${Date.now()}`;
}

/** Maps form data to table columns (image lists are stored as JSON text). */
function toColumns(name: CollectionName, data: Record<string, unknown>) {
  const cols: Record<string, unknown> = {};
  for (const f of COLLECTIONS[name].fields) {
    if (!(f.name in data)) continue;
    if (f.type === "imageList") cols[`${f.name}_json`] = JSON.stringify(data[f.name] ?? []);
    else cols[f.name] = data[f.name];
  }
  return cols;
}

function fromRow(name: CollectionName, row: Record<string, unknown>) {
  const out: Record<string, unknown> = { ...row, id: Number(row.id) };
  for (const f of COLLECTIONS[name].fields) {
    if (f.type === "imageList") {
      try {
        out[f.name] = JSON.parse(String(row[`${f.name}_json`] ?? "[]"));
      } catch {
        out[f.name] = [];
      }
      delete out[`${f.name}_json`];
    } else if (f.type === "checkbox") {
      out[f.name] = Boolean(Number(row[f.name]));
    }
  }
  return out;
}

export async function listCollection(name: CollectionName) {
  const def = COLLECTIONS[name];
  const rows = await query<Record<string, unknown>>(`SELECT * FROM ${def.table} ORDER BY ${def.orderBy}`);
  return rows.map((r) => fromRow(name, r));
}

export async function createItem(name: CollectionName, raw: Record<string, unknown>): Promise<{ id?: number; errors?: Errors }> {
  const def = COLLECTIONS[name];
  const { data, errors } = cleanObject(def.fields, raw);
  if (Object.keys(errors).length) return { errors };
  if (def.slugFrom) data.slug = await uniqueSlug(def.table, String(data.slug || data[def.slugFrom] || "item"));
  const cols = toColumns(name, data);
  const keys = Object.keys(cols);
  const result = await execute(
    `INSERT INTO ${def.table} (${keys.join(", ")}) VALUES (${keys.map(() => "?").join(", ")})`,
    keys.map((k) => cols[k]),
  );
  clearContentCache();
  return { id: result.insertId };
}

export async function updateItem(name: CollectionName, id: number, raw: Record<string, unknown>): Promise<{ errors?: Errors }> {
  const def = COLLECTIONS[name];
  const { data, errors } = cleanObject(def.fields, raw);
  if (Object.keys(errors).length) return { errors };
  if (def.slugFrom) data.slug = await uniqueSlug(def.table, String(data.slug || data[def.slugFrom] || "item"), id);
  const cols = toColumns(name, data);
  const keys = Object.keys(cols);
  const result = await execute(`UPDATE ${def.table} SET ${keys.map((k) => `${k} = ?`).join(", ")} WHERE id = ?`, [
    ...keys.map((k) => cols[k]),
    id,
  ]);
  if (!result.affectedRows) return { errors: { _: "This item no longer exists." } };
  clearContentCache();
  return {};
}

export async function deleteItem(name: CollectionName, id: number) {
  const result = await execute(`DELETE FROM ${COLLECTIONS[name].table} WHERE id = ?`, [id]);
  clearContentCache();
  return result.affectedRows > 0;
}
