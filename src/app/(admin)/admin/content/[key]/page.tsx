import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { getContentSectionDef } from "@/lib/admin-schema";
import { getAdminContent } from "@/lib/admin-data";
import { ContentEditor } from "@/components/admin/content-editor";

export const dynamic = "force-dynamic";

export default async function EditContent(props: PageProps<"/admin/content/[key]">) {
  await requireAdmin();
  const { key } = await props.params;
  const def = getContentSectionDef(key);
  if (!def) notFound();
  const initial = await getAdminContent(key);
  if (!initial) notFound();
  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/content" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-pdm-blue mb-2">
          <ArrowLeft size={16} /> Homepage content
        </Link>
        <h1 className="text-2xl sm:text-3xl font-bold text-pdm-dark">{def.label}</h1>
        <p className="text-gray-500 mt-1">{def.description}</p>
      </div>
      <ContentEditor sectionKey={key} initial={initial} />
    </div>
  );
}
