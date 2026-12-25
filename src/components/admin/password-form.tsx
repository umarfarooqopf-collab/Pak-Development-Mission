"use client";

import { useState } from "react";
import { inputCls } from "./styles";
import { SaveBar, type SaveState } from "./save-bar";

export function PasswordForm() {
  const [state, setState] = useState<SaveState>({ status: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (fd.get("next") !== fd.get("confirm")) {
      setState({ status: "error", message: "The new passwords do not match." });
      return;
    }
    setState({ status: "saving" });
    const res = await fetch("/api/admin/password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ current: fd.get("current"), next: fd.get("next") }),
    }).catch(() => null);
    const data = res ? await res.json().catch(() => ({})) : {};
    if (!res || !res.ok) {
      setState({ status: "error", message: data.error || "Could not change the password." });
      return;
    }
    form.reset();
    setState({ status: "saved" });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 space-y-5 max-w-lg">
        <div>
          <label htmlFor="current" className="block text-sm font-medium text-gray-700 mb-1">Current password</label>
          <input id="current" name="current" type="password" required autoComplete="current-password" className={inputCls} />
        </div>
        <div>
          <label htmlFor="next" className="block text-sm font-medium text-gray-700 mb-1">New password</label>
          <input id="next" name="next" type="password" required minLength={10} autoComplete="new-password" className={inputCls} />
          <p className="text-xs text-gray-500 mt-1">At least 10 characters. You will be signed out on other devices.</p>
        </div>
        <div>
          <label htmlFor="confirm" className="block text-sm font-medium text-gray-700 mb-1">Repeat new password</label>
          <input id="confirm" name="confirm" type="password" required minLength={10} autoComplete="new-password" className={inputCls} />
        </div>
      </div>
      <SaveBar state={state} label="Change password" />
    </form>
  );
}
