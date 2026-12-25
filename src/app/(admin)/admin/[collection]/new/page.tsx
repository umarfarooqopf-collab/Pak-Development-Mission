import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { COLLECTIONS, isCollectionName } from "@/lib/admin-schema";
import { ItemEditor } from "@/components/admin/item-editor";

export const dynamic = "force-dynamic";

export default async function NewItem(props: PageProps<"/admin/[collection]/new">) {
  await requireAdmin();
  const { collection } = await props.params;
  if (!isCollectionName(collection)) notFound();
  const def = COLLECTIONS[collection];
  const initial: Record<string, unknown> = {};
  for (const f of def.fields) {
    initial[f.name] =
      f.type === "checkbox" ? f.name === "published" : f.type === "imageList" ? [] : f.type === "select" ? f.options?.[0]?.value ?? "" : f.type === "number" ? 0 : "";
  }
  return (
    <div className="space-y-6">
      <div>
        <Link href={`/admin/${collection}`} className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-pdm-blue mb-2">
          <ArrowLeft size={16} /> {def.label}
        </Link>
        <h1 className="text-2xl sm:text-3xl font-bold text-pdm-dark">Add {def.singular}</h1>
      </div>
      <ItemEditor collection={collection} initial={initial} />
    </div>
  );
}
