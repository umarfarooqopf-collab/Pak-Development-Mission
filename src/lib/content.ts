import "server-only";
import { connection } from "next/server";
import { isDbConfigured, query } from "./db";
import {
  defaultContent,
  seedGallery,
  seedNews,
  seedProjects,
  seedTeam,
  type ContentKey,
  type SiteContent,
} from "./site-defaults";

// Public pages read content through these loaders. Results are cached in memory
// for 60 seconds (cleared immediately when an admin saves), and if the database
// is unreachable the built-in defaults are shown so the site never goes blank.

export type Project = {
  id: number; slug: string; title: string; program_area: string; location: string; period: string;
  partners: string; summary: string; body: string; outcome: string; image: string; gallery: string[];
  source: string; featured: boolean;
};
export type TeamMember = { id: number; name: string; designation: string; bio: string; image: string };
export type GalleryItem = { id: number; image: string; caption: string };
export type NewsPost = {
  id: number; slug: string; kind: "news" | "publication" | "event"; title: string; summary: string; body: string;
  image: string; file_url: string; location: string; published_at: string | null;
};

const TTL = 60_000;
// Kept on globalThis: API routes and pages are bundled separately, and both must
// see the same cache so an admin's save shows on the site straight away.
const g = globalThis as unknown as { pdmContentCache?: Map<string, { at: number; value: unknown }> };
const store = (g.pdmContentCache ??= new Map());

export function clearContentCache() {
  store.clear();
}

async function cached<T>(key: string, load: () => Promise<T>, fallback: () => T): Promise<T> {
  await connection(); // always render with fresh data at request time
  const hit = store.get(key);
  if (hit && Date.now() - hit.at < TTL) return hit.value as T;
  if (!isDbConfigured()) return fallback();
  try {
    const value = await load();
    store.set(key, { at: Date.now(), value });
    return value;
  } catch (err) {
    console.error(`[pdm] Using built-in content for "${key}":`, (err as Error).message);
    return fallback();
  }
}

function parseList(json: unknown): string[] {
  try {
    const v = JSON.parse(String(json ?? "[]"));
    return Array.isArray(v) ? v.filter((x) => typeof x === "string" && x) : [];
  } catch {
    return [];
  }
}

// ---------- Site content sections ----------

export async function getSiteContent(): Promise<SiteContent> {
  return cached(
    "content",
    async () => {
      const rows = await query<{ content_key: string; value_json: string }>("SELECT content_key, value_json FROM site_content");
      const merged = structuredClone(defaultContent) as Record<string, unknown>;
      for (const row of rows) {
        if (!(row.content_key in merged)) continue;
        try {
          merged[row.content_key] = { ...(merged[row.content_key] as object), ...JSON.parse(row.value_json) };
        } catch {
          /* keep the default for a damaged row */
        }
      }
      return merged as SiteContent;
    },
    () => defaultContent,
  );
}

export async function getContentSection<K extends ContentKey>(key: K): Promise<SiteContent[K]> {
  return (await getSiteContent())[key];
}

// ---------- Projects ----------

type ProjectRow = Omit<Project, "gallery" | "featured"> & { gallery_json: string; featured: number };

export function toProject(r: ProjectRow): Project {
  return {
    id: Number(r.id), slug: r.slug, title: r.title, program_area: r.program_area ?? "", location: r.location ?? "",
    period: r.period ?? "", partners: r.partners ?? "", summary: r.summary ?? "", body: r.body ?? "",
    outcome: r.outcome ?? "", image: r.image ?? "", gallery: parseList(r.gallery_json), source: r.source ?? "",
    featured: Boolean(Number(r.featured)),
  };
}

const fallbackProjects = (): Project[] =>
  seedProjects
    .filter((p) => p.published)
    .map((p, i) => ({ ...p, id: i + 1 }))
    .sort((a, b) => Number(b.featured) - Number(a.featured));

export async function getProjects(): Promise<Project[]> {
  return cached(
    "projects",
    async () =>
      (await query<ProjectRow>("SELECT * FROM projects WHERE published = 1 ORDER BY featured DESC, sort_order, id")).map(toProject),
    fallbackProjects,
  );
}

export async function getProject(slug: string): Promise<Project | null> {
  return (await getProjects()).find((p) => p.slug === slug) ?? null;
}

// ---------- Team ----------

export async function getTeam(): Promise<TeamMember[]> {
  return cached(
    "team",
    async () =>
      (await query<TeamMember>("SELECT id, name, designation, bio, image FROM team_members WHERE published = 1 ORDER BY sort_order, id")).map(
        (r) => ({ id: Number(r.id), name: r.name, designation: r.designation ?? "", bio: r.bio ?? "", image: r.image ?? "" }),
      ),
    () => seedTeam.filter((t) => t.published).map((t, i) => ({ id: i + 1, name: t.name, designation: t.designation, bio: t.bio, image: t.image })),
  );
}

// ---------- Gallery ----------

export async function getGallery(): Promise<GalleryItem[]> {
  return cached(
    "gallery",
    async () =>
      (await query<GalleryItem>("SELECT id, image, caption FROM gallery_items WHERE published = 1 ORDER BY sort_order, id")).map((r) => ({
        id: Number(r.id), image: r.image, caption: r.caption ?? "",
      })),
    () => seedGallery.map((g, i) => ({ id: i + 1, ...g })),
  );
}

// ---------- News, publications and events ----------

type NewsRow = NewsPost;

export function toNews(r: NewsRow): NewsPost {
  return {
    id: Number(r.id), slug: r.slug, kind: r.kind, title: r.title, summary: r.summary ?? "", body: r.body ?? "",
    image: r.image ?? "", file_url: r.file_url ?? "", location: r.location ?? "", published_at: r.published_at || null,
  };
}

export async function getNews(kind?: NewsPost["kind"]): Promise<NewsPost[]> {
  const all = await cached(
    "news",
    async () =>
      (await query<NewsRow>("SELECT * FROM news_posts WHERE published = 1 ORDER BY published_at DESC, id DESC")).map(toNews),
    () => seedNews.filter((n) => n.published).map((n, i) => ({ ...n, id: i + 1 })),
  );
  return kind ? all.filter((n) => n.kind === kind) : all;
}

export async function getNewsPost(slug: string): Promise<NewsPost | null> {
  return (await getNews()).find((n) => n.slug === slug) ?? null;
}
