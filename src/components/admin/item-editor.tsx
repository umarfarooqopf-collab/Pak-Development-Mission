"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { COLLECTIONS } from "@/lib/admin-schema";
import { FieldEditor } from "./field-editor";
import { SaveBar, type SaveState } from "./save-bar";

export function ItemEditor({ collection, id, initial }: { collection: string; id?: number; initial: Record<string, unknown> }) {
  const def = COLLECTIONS[collection];
  const router = useRouter();
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<SaveState>({ status: "idle" });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState({ status: "saving" });
    const res = await fetch(id ? `/api/admin/collections/${collection}/${id}` : `/api/admin/collections/${collection}`, {
      method: id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    }).catch(() => null);
    const data = res ? await res.json().catch(() => ({})) : {};
    if (!res || !res.ok) {
      setErrors(data.fields || {});
      setState({ status: "error", message: data.error || "Could not save." });
      return;
    }
    setErrors({});
    if (!id) {
      router.push(`/admin/${collection}?saved=1`);
      router.refresh();
      return;
    }
    setState({ status: "saved" });
    router.refresh();
  }

  async function onDelete() {
    if (!id || !confirm(`Delete this ${def.singular}? This cannot be undone.`)) return;
    const res = await fetch(`/api/admin/collections/${collection}/${id}`, { method: "DELETE" }).catch(() => null);
    if (!res || !res.ok) {
      setState({ status: "error", message: "Could not delete." });
      return;
    }
    router.push(`/admin/${collection}`);
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 space-y-6">
        {def.fields.map((f) => (
          <FieldEditor key={f.name} field={f} value={values[f.name]} error={errors[f.name]} onChange={(v) => setValues((prev) => ({ ...prev, [f.name]: v }))} />
        ))}
      </div>
      <SaveBar state={state} label={id ? "Save changes" : `Add ${def.singular}`}>
        {id && (
          <button type="button" onClick={onDelete} className="inline-flex items-center gap-1 text-sm text-red-600 hover:bg-red-50 px-3 py-2 rounded-lg">
            <Trash2 size={16} /> Delete
          </button>
        )}
      </SaveBar>
    </form>
  );
}
