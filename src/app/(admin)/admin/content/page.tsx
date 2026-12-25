import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { CONTENT_SECTIONS } from "@/lib/admin-schema";

export const dynamic = "force-dynamic";

export default async function ContentIndex() {
  await requireAdmin();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-pdm-dark">Homepage content</h1>
        <p className="text-gray-500 mt-1">Edit the text, numbers and photos on the homepage. The hero slider is not changed here.</p>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2">
        {CONTENT_SECTIONS.map((s) => (
          <li key={s.key}>
            <Link href={`/admin/content/${s.key}`} className="flex items-center gap-3 bg-white rounded-2xl border border-gray-200 p-5 hover:shadow-md hover:border-pdm-green/40 transition h-full">
              <span className="flex-grow">
                <span className="block font-semibold text-pdm-dark">{s.label}</span>
                <span className="block text-sm text-gray-500 mt-1">{s.description}</span>
              </span>
              <ArrowRight size={18} className="text-gray-400 flex-shrink-0" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
