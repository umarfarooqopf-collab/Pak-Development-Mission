import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { COLLECTIONS, isCollectionName } from "@/lib/admin-schema";
import { listCollection } from "@/lib/admin-data";
import { ItemEditor } from "@/components/admin/item-editor";

export const dynamic = "force-dynamic";

const publicLink: Record<string, (slug: string) => string> = {
  projects: (slug) => `/programs/projects/${slug}`,
  news: (slug) => `/publications/${slug}`,
};

export default async function EditItem(props: PageProps<"/admin/[collection]/[id]">) {
  await requireAdmin();
  const { collection, id } = await props.params;
  if (!isCollectionName(collection)) notFound();
  const def = COLLECTIONS[collection];
  const item = (await listCollection(collection)).find((x) => x.id === Number(id));
  if (!item) notFound();
  const initial: Record<string, unknown> = {};
  for (const f of def.fields) initial[f.name] = item[f.name] ?? (f.type === "imageList" ? [] : "");
  const link = publicLink[collection] && item.slug ? publicLink[collection](String(item.slug)) : null;

  return (
    <div className="space-y-6">
      <div>
        <Link href={`/admin/${collection}`} className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-pdm-blue mb-2">
          <ArrowLeft size={16} /> {def.label}
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl sm:text-3xl font-bold text-pdm-dark">Edit {def.singular}</h1>
          {link && item.published === true && (
            <a href={link} target="_blank" className="inline-flex items-center gap-1 text-sm text-pdm-blue hover:underline">
              View on website <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
      <ItemEditor collection={collection} id={Number(id)} initial={initial} />
    </div>
  );
}
