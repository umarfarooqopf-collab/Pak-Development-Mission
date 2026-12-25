"use client";

import { CheckCircle2, Loader2 } from "lucide-react";

export type SaveState = { status: "idle" | "saving" | "saved" | "error"; message?: string };

export function SaveBar({ state, label = "Save changes", children }: { state: SaveState; label?: string; children?: React.ReactNode }) {
  return (
    <div className="sticky bottom-0 -mx-4 sm:mx-0 bg-white/95 border-t sm:border sm:rounded-xl border-gray-200 px-4 py-3 flex flex-wrap items-center gap-3 shadow-[0_-4px_12px_rgba(0,0,0,0.04)]">
      <button type="submit" disabled={state.status === "saving"} className="inline-flex items-center gap-2 bg-pdm-green hover:bg-green-600 disabled:opacity-70 text-white font-bold px-5 py-2.5 rounded-lg shadow">
        {state.status === "saving" && <Loader2 size={16} className="animate-spin" />}
        {state.status === "saving" ? "Saving…" : label}
      </button>
      {children}
      <span className="flex-grow" />
      {state.status === "saved" && (
        <span className="inline-flex items-center gap-1 text-sm text-pdm-green font-medium" role="status">
          <CheckCircle2 size={16} /> Saved
        </span>
      )}
      {state.status === "error" && (
        <span className="text-sm text-red-600" role="alert">
          {state.message}
        </span>
      )}
    </div>
  );
}
