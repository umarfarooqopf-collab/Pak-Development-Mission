"use client";

import { useRef, useState } from "react";
import { ArrowDown, ArrowUp, ImagePlus, Loader2, Plus, Trash2, Upload } from "lucide-react";
import type { Field } from "@/lib/admin-schema";
import { inputCls } from "./styles";


type Value = unknown;

async function uploadFile(file: File): Promise<string> {
  const fd = new FormData();
  fd.append("file", file);
  const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Upload failed.");
  return data.url as string;
}

function UploadButton({ accept, onUploaded, label }: { accept: string; onUploaded: (url: string) => void; label: string }) {
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  return (
    <div>
      <input
        ref={ref}
        type="file"
        accept={accept}
        className="hidden"
        onChange={async (e) => {
          const file = e.target.files?.[0];
          e.target.value = "";
          if (!file) return;
          setBusy(true);
          setError("");
          try {
            onUploaded(await uploadFile(file));
          } catch (err) {
            setError((err as Error).message);
          } finally {
            setBusy(false);
          }
        }}
      />
      <button
        type="button"
        onClick={() => ref.current?.click()}
        disabled={busy}
        className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg border border-gray-300 bg-white hover:bg-gray-50 disabled:opacity-60"
      >
        {busy ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
        {busy ? "Uploading…" : label}
      </button>
      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  );
}

function ImageInput({ id, value, onChange }: { id: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 sm:items-start">
      <div className="w-full sm:w-32 h-24 rounded-lg border border-gray-200 bg-gray-50 overflow-hidden flex items-center justify-center flex-shrink-0">
        {value ? <img src={value} alt="" className="w-full h-full object-cover" /> : <ImagePlus className="text-gray-300" size={28} />}
      </div>
      <div className="flex-grow space-y-2">
        <input id={id} type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder="/images/... or upload" className={inputCls} />
        <div className="flex flex-wrap gap-2">
          <UploadButton accept="image/jpeg,image/png,image/webp,image/gif" onUploaded={onChange} label="Upload image" />
          {value && (
            <button type="button" onClick={() => onChange("")} className="text-sm text-red-600 hover:underline px-2">
              Remove
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function move<T>(arr: T[], i: number, d: number) {
  const next = [...arr];
  const j = i + d;
  if (j < 0 || j >= next.length) return next;
  [next[i], next[j]] = [next[j], next[i]];
  return next;
}

function emptyItem(fields: Field[]) {
  return Object.fromEntries(fields.map((f) => [f.name, f.type === "checkbox" ? false : f.type === "stringList" || f.type === "imageList" ? [] : ""]));
}

export function FieldEditor({ field, value, onChange, error, idPrefix = "" }: { field: Field; value: Value; onChange: (v: Value) => void; error?: string; idPrefix?: string }) {
  const id = `${idPrefix}f-${field.name}`;
  const str = typeof value === "string" ? value : value == null ? "" : String(value);

  let control: React.ReactNode;
  switch (field.type) {
    case "textarea":
      control = <textarea id={id} value={str} onChange={(e) => onChange(e.target.value)} rows={field.max && field.max > 2000 ? 10 : 4} maxLength={field.max} className={inputCls} />;
      break;
    case "number":
      control = <input id={id} type="number" value={str} onChange={(e) => onChange(e.target.value)} className={`${inputCls} max-w-[10rem]`} />;
      break;
    case "date":
      control = <input id={id} type="date" value={str.slice(0, 10)} onChange={(e) => onChange(e.target.value)} className={`${inputCls} max-w-[12rem]`} />;
      break;
    case "checkbox":
      control = (
        <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
          <input id={id} type="checkbox" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} className="w-5 h-5 accent-pdm-green" />
          {field.label}
        </label>
      );
      break;
    case "select":
      control = (
        <select id={id} value={str} onChange={(e) => onChange(e.target.value)} className={`${inputCls} max-w-xs`}>
          {field.options?.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      );
      break;
    case "image":
      control = <ImageInput id={id} value={str} onChange={onChange} />;
      break;
    case "file":
      control = (
        <div className="space-y-2">
          <input id={id} type="text" value={str} onChange={(e) => onChange(e.target.value)} placeholder="/reports/... or upload" className={inputCls} />
          <div className="flex flex-wrap gap-2 items-center">
            <UploadButton accept="application/pdf" onUploaded={onChange} label="Upload PDF" />
            {str && (
              <a href={str} target="_blank" rel="noreferrer" className="text-sm text-pdm-blue hover:underline">
                Open file
              </a>
            )}
          </div>
        </div>
      );
      break;
    case "stringList": {
      const list = Array.isArray(value) ? (value as string[]) : [];
      control = (
        <div className="space-y-2">
          {list.map((item, i) => (
            <div key={i} className="flex gap-2">
              <input type="text" value={item} maxLength={field.max} onChange={(e) => onChange(list.map((x, j) => (j === i ? e.target.value : x)))} className={inputCls} aria-label={`${field.label} ${i + 1}`} />
              <button type="button" onClick={() => onChange(list.filter((_, j) => j !== i))} className="p-2 text-red-600 hover:bg-red-50 rounded-lg" aria-label="Remove">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
          <button type="button" onClick={() => onChange([...list, ""])} className="inline-flex items-center gap-1 text-sm font-semibold text-pdm-green">
            <Plus size={16} /> Add
          </button>
        </div>
      );
      break;
    }
    case "imageList": {
      const list = Array.isArray(value) ? (value as string[]) : [];
      control = (
        <div className="space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {list.map((src, i) => (
              <div key={`${src}-${i}`} className="relative group rounded-lg overflow-hidden border border-gray-200 aspect-[4/3] bg-gray-50">
                <img src={src} alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 flex justify-between bg-black/50 p-1">
                  <button type="button" onClick={() => onChange(move(list, i, -1))} className="p-1 text-white" aria-label="Move left">
                    <ArrowUp size={14} className="-rotate-90" />
                  </button>
                  <button type="button" onClick={() => onChange(list.filter((_, j) => j !== i))} className="p-1 text-white" aria-label="Remove photo">
                    <Trash2 size={14} />
                  </button>
                  <button type="button" onClick={() => onChange(move(list, i, 1))} className="p-1 text-white" aria-label="Move right">
                    <ArrowDown size={14} className="-rotate-90" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <UploadButton accept="image/jpeg,image/png,image/webp,image/gif" onUploaded={(url) => onChange([...list, url])} label="Add photo" />
        </div>
      );
      break;
    }
    case "list": {
      const list = Array.isArray(value) ? (value as Record<string, unknown>[]) : [];
      const sub = field.fields ?? [];
      control = (
        <div className="space-y-4">
          {list.map((item, i) => (
            <div key={i} className="border border-gray-200 rounded-xl p-4 bg-gray-50/60">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-semibold text-gray-700">
                  {i + 1}. {String(item[sub[0]?.name] ?? "") || "New item"}
                </p>
                <div className="flex gap-1">
                  <button type="button" onClick={() => onChange(move(list, i, -1))} disabled={i === 0} className="p-1.5 rounded hover:bg-white disabled:opacity-30" aria-label="Move up">
                    <ArrowUp size={16} />
                  </button>
                  <button type="button" onClick={() => onChange(move(list, i, 1))} disabled={i === list.length - 1} className="p-1.5 rounded hover:bg-white disabled:opacity-30" aria-label="Move down">
                    <ArrowDown size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => confirm("Remove this item?") && onChange(list.filter((_, j) => j !== i))}
                    className="p-1.5 rounded text-red-600 hover:bg-red-50"
                    aria-label="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <div className="space-y-4">
                {sub.map((sf) => (
                  <FieldEditor
                    key={sf.name}
                    field={sf}
                    idPrefix={`${idPrefix}${field.name}-${i}-`}
                    value={item[sf.name]}
                    onChange={(v) => onChange(list.map((x, j) => (j === i ? { ...x, [sf.name]: v } : x)))}
                  />
                ))}
              </div>
            </div>
          ))}
          <button type="button" onClick={() => onChange([...list, emptyItem(sub)])} className="inline-flex items-center gap-1 px-3 py-2 text-sm font-semibold text-pdm-green border border-dashed border-pdm-green rounded-lg hover:bg-pdm-green/5">
            <Plus size={16} /> Add item
          </button>
        </div>
      );
      break;
    }
    default:
      control = (
        <input id={id} type={field.type === "url" ? "url" : "text"} value={str} onChange={(e) => onChange(e.target.value)} maxLength={field.max} className={inputCls} />
      );
  }

  return (
    <div>
      {field.type !== "checkbox" && (
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
          {field.label} {field.required && <span className="text-red-500">*</span>}
        </label>
      )}
      {control}
      {field.help && <p className="text-xs text-gray-500 mt-1">{field.help}</p>}
      {error && <p className="text-sm text-red-600 mt-1">{error}</p>}
    </div>
  );
}
