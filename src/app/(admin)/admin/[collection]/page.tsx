import Link from "next/link";
import { notFound } from "next/navigation";
import { EyeOff, Plus, Star } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { COLLECTIONS, isCollectionName } from "@/lib/admin-schema";
import { listCollection } from "@/lib/admin-data";

export const dynamic = "force-dynamic";

export default async function CollectionPage(props: PageProps<"/admin/[collection]">) {
  await requireAdmin();
  const { collection } = await props.params;
  if (!isCollectionName(collection)) notFound();
  const def = COLLECTIONS[collection];
  const items = await listCollection(collection);
  const saved = (await props.searchParams).saved;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-pdm-dark">{def.label}</h1>
          <p className="text-gray-500 mt-1">{def.description}</p>
        </div>
        <Link href={`/admin/${collection}/new`} className="inline-flex items-center gap-2 bg-pdm-green text-white text-sm font-semibold px-4 py-2.5 rounded-lg shadow hover:bg-green-600">
          <Plus size={16} /> Add {def.singular}
        </Link>
      </div>
      {saved && <p className="bg-green-50 border border-green-200 text-green-800 text-sm rounded-lg p-3" role="status">Saved.</p>}
      {items.length ? (
        <ul className={collection === "gallery" ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4" : "space-y-3"}>
          {items.map((item) => {
            const image = def.imageField ? String(item[def.imageField] ?? "") : "";
            const title = String(item[def.titleField] ?? "") || "(no caption)";
            const subtitle = def.subtitleField ? String(item[def.subtitleField] ?? "") : "";
            const hidden = item.published === false;
            if (collection === "gallery") {
              return (
                <li key={String(item.id)}>
                  <Link href={`/admin/${collection}/${item.id}`} className="block bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition">
                    <div className="relative aspect-[4/3] bg-gray-100">
                      {image && <img src={image} alt="" className="w-full h-full object-cover" />}
                      {hidden && <span className="absolute top-2 left-2 bg-gray-800/80 text-white text-xs px-2 py-0.5 rounded-full">Hidden</span>}
                    </div>
                    <p className="p-2 text-xs text-gray-600 truncate">{title}</p>
                  </Link>
                </li>
              );
            }
            return (
              <li key={String(item.id)}>
                <Link href={`/admin/${collection}/${item.id}`} className="flex items-center gap-4 bg-white rounded-xl border border-gray-200 p-3 hover:shadow-md transition">
                  <div className="w-16 h-16 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
                    {image && <img src={image} alt="" className="w-full h-full object-cover object-top" />}
                  </div>
                  <div className="min-w-0 flex-grow">
                    <p className="font-semibold text-pdm-dark truncate">{title}</p>
                    {subtitle && <p className="text-sm text-gray-500 truncate capitalize">{subtitle}</p>}
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    {item.featured === true && (
                      <span className="inline-flex items-center gap-1 text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                        <Star size={12} /> Featured
                      </span>
                    )}
                    {hidden && (
                      <span className="inline-flex items-center gap-1 text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                        <EyeOff size={12} /> Hidden
                      </span>
                    )}
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="bg-white rounded-xl border border-gray-200 p-8 text-center text-gray-500">Nothing here yet.</p>
      )}
    </div>
  );
}
