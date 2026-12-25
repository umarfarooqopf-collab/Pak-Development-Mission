"use client";

import { useState } from "react";
import { getContentSectionDef } from "@/lib/admin-schema";
import { FieldEditor } from "./field-editor";
import { SaveBar, type SaveState } from "./save-bar";

export function ContentEditor({ sectionKey, initial }: { sectionKey: string; initial: Record<string, unknown> }) {
  const def = getContentSectionDef(sectionKey)!;
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<SaveState>({ status: "idle" });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState({ status: "saving" });
    const res = await fetch(`/api/admin/content/${sectionKey}`, {
      method: "PUT",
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
    setState({ status: "saved" });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 space-y-6">
        {def.fields.map((f) => (
          <FieldEditor key={f.name} field={f} value={values[f.name]} error={errors[f.name]} onChange={(v) => setValues((prev) => ({ ...prev, [f.name]: v }))} />
        ))}
      </div>
      <SaveBar state={state} />
    </form>
  );
}
