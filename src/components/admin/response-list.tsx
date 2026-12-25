"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Loader2, Mail, Phone, Trash2 } from "lucide-react";
import { RESPONSE_STATUSES, STATUS_LABELS, statusBadge, type ResponseStatus } from "@/lib/validation";
import { inputCls } from "./styles";

export type ResponseItem = {
  id: number;
  status: ResponseStatus;
  name: string;
  email: string;
  phone: string;
  when: string;
  heading: string;
  details: { label: string; value: string }[];
  message: string;
  notes: string;
};


function Row({ type, item }: { type: string; item: ResponseItem }) {
  const router = useRouter();
  const [status, setStatus] = useState(item.status);
  const [notes, setNotes] = useState(item.notes);
  const [busy, setBusy] = useState("");
  const [msg, setMsg] = useState("");

  async function patch(body: Record<string, unknown>, what: string) {
    setBusy(what);
    setMsg("");
    const res = await fetch(`/api/admin/responses/${type}/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).catch(() => null);
    setBusy("");
    if (!res || !res.ok) {
      setMsg("Could not save.");
      return false;
    }
    setMsg("Saved");
    router.refresh();
    return true;
  }

  async function remove() {
    if (!confirm(`Delete the entry from ${item.name}? This cannot be undone.`)) return;
    setBusy("delete");
    const res = await fetch(`/api/admin/responses/${type}/${item.id}`, { method: "DELETE" }).catch(() => null);
    setBusy("");
    if (!res || !res.ok) {
      setMsg("Could not delete.");
      return;
    }
    router.refresh();
  }

  return (
    <li>
      <details className="group bg-white rounded-xl border border-gray-200 open:shadow-md open:border-pdm-green/40">
        <summary className="list-none cursor-pointer p-4 flex flex-wrap sm:flex-nowrap items-center gap-x-4 gap-y-1 [&::-webkit-details-marker]:hidden">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusBadge[status]}`}>{STATUS_LABELS[status]}</span>
          <span className="font-semibold text-pdm-dark">{item.name}</span>
          <span className="text-sm text-gray-500 truncate flex-grow min-w-0 basis-full sm:basis-auto order-last sm:order-none">{item.heading}</span>
          <span className="text-xs text-gray-400 whitespace-nowrap ml-auto">{item.when}</span>
          <ChevronDown size={18} className="text-gray-400 group-open:rotate-180 transition-transform" />
        </summary>
        <div className="border-t border-gray-100 p-4 sm:p-5 grid gap-6 md:grid-cols-2">
          <div className="space-y-3 text-sm">
            <p className="flex items-center gap-2">
              <Mail size={16} className="text-gray-400" />
              <a href={`mailto:${item.email}`} className="text-pdm-blue hover:underline break-all">{item.email}</a>
            </p>
            {item.phone && (
              <p className="flex items-center gap-2">
                <Phone size={16} className="text-gray-400" />
                <a href={`tel:${item.phone.replace(/[^+\d]/g, "")}`} className="text-pdm-blue hover:underline">{item.phone}</a>
              </p>
            )}
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
              {item.details.filter((d) => d.value).map((d) => (
                <div key={d.label} className="contents">
                  <dt className="text-gray-500">{d.label}</dt>
                  <dd className="text-pdm-dark">{d.value}</dd>
                </div>
              ))}
            </dl>
            {item.message && <p className="whitespace-pre-wrap bg-gray-50 rounded-lg p-3 text-gray-700">{item.message}</p>}
          </div>
          <div className="space-y-4">
            <div>
              <label htmlFor={`status-${item.id}`} className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                id={`status-${item.id}`}
                value={status}
                onChange={async (e) => {
                  const next = e.target.value as ResponseStatus;
                  const prev = status;
                  setStatus(next);
                  if (!(await patch({ status: next }, "status"))) setStatus(prev);
                }}
                className={`${inputCls} max-w-xs`}
              >
                {RESPONSE_STATUSES.map((s) => (
                  <option key={s} value={s}>{STATUS_LABELS[s]}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor={`notes-${item.id}`} className="block text-sm font-medium text-gray-700 mb-1">Internal notes</label>
              <textarea id={`notes-${item.id}`} rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={5000} className={inputCls} />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" onClick={() => patch({ admin_notes: notes }, "notes")} disabled={!!busy} className="inline-flex items-center gap-2 bg-pdm-blue text-white text-sm font-semibold px-4 py-2 rounded-lg disabled:opacity-60">
                {busy === "notes" && <Loader2 size={14} className="animate-spin" />} Save notes
              </button>
              <button type="button" onClick={remove} disabled={!!busy} className="inline-flex items-center gap-1 text-sm text-red-600 hover:bg-red-50 px-3 py-2 rounded-lg">
                {busy === "delete" ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={16} />} Delete
              </button>
              {msg && <span className={`text-sm ${msg === "Saved" ? "text-pdm-green" : "text-red-600"}`}>{msg}</span>}
            </div>
          </div>
        </div>
      </details>
    </li>
  );
}

export function ResponseList({ type, items }: { type: string; items: ResponseItem[] }) {
  if (!items.length) return <p className="bg-white rounded-xl border border-gray-200 p-8 text-center text-gray-500">No entries match.</p>;
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <Row key={item.id} type={type} item={item} />
      ))}
    </ul>
  );
}
