"use client";

import Link from "next/link";
import { useState } from "react";
import { Loader2, Lock } from "lucide-react";

export function LoginForm() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: fd.get("email"), password: fd.get("password") }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Login failed.");
        setBusy(false);
        return;
      }
      window.location.href = "/admin";
    } catch {
      setError("Could not reach the server.");
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-pdm-light py-12 px-4">
      <div className="w-full max-w-md bg-white p-8 sm:p-10 rounded-2xl shadow-lg border border-gray-100">
        <div className="text-center mb-8">
          <img src="/logos/pdm.png" alt="Pak Development Mission" className="h-16 w-auto mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-pdm-blue">Admin login</h1>
          <p className="text-gray-500 text-sm mt-1">Sign in to manage the website</p>
        </div>
        {error && (
          <div className="bg-red-50 text-red-700 p-3 rounded-lg border border-red-200 text-sm mb-5" role="alert">
            {error}
          </div>
        )}
        <form onSubmit={onSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input id="email" name="email" type="email" required autoComplete="username" className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-pdm-green focus:border-pdm-green outline-none" />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input id="password" name="password" type="password" required autoComplete="current-password" className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-pdm-green focus:border-pdm-green outline-none" />
          </div>
          <button type="submit" disabled={busy} className="w-full bg-pdm-green hover:bg-green-600 disabled:opacity-70 text-white font-bold py-3 rounded-lg transition shadow flex items-center justify-center gap-2">
            {busy ? <Loader2 className="animate-spin" size={18} /> : <Lock size={18} />}
            {busy ? "Signing in…" : "Sign in"}
          </button>
        </form>
        <p className="text-center text-xs text-gray-400 mt-6">
          <Link href="/" className="hover:text-pdm-blue">← Back to the website</Link>
        </p>
      </div>
    </div>
  );
}
