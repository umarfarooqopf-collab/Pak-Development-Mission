"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  ExternalLink,
  FileText,
  FolderKanban,
  Images,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  PenSquare,
  UserCog,
  Users,
  UsersRound,
  X,
} from "lucide-react";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/volunteers", label: "Volunteers", icon: Users },
  { href: "/admin/messages", label: "Messages", icon: Mail },
  { href: "/admin/content", label: "Homepage content", icon: PenSquare },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban },
  { href: "/admin/team", label: "Team", icon: UsersRound },
  { href: "/admin/gallery", label: "Gallery", icon: Images },
  { href: "/admin/news", label: "News & publications", icon: FileText },
  { href: "/admin/account", label: "My account", icon: UserCog },
];

export function AdminShell({ admin, newCount, children }: { admin: { name: string; email: string }; newCount: number; children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => {});
    window.location.href = "/admin";
  }

  const active = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  const nav = (
    <nav className="flex flex-col h-full">
      <div className="flex items-center gap-3 px-5 h-16 border-b border-white/10">
        <img src="/logos/pdm.png" alt="" className="h-9 w-auto bg-white rounded p-0.5" />
        <div className="leading-tight">
          <p className="font-bold text-white">PDM Admin</p>
          <p className="text-xs text-blue-200">Pak Development Mission</p>
        </div>
      </div>
      <ul className="flex-grow overflow-y-auto py-4 px-3 space-y-1">
        {NAV.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                active(item.href) ? "bg-pdm-green text-white" : "text-blue-100 hover:bg-white/10 hover:text-white"
              }`}
              aria-current={active(item.href) ? "page" : undefined}
            >
              <item.icon size={18} />
              <span className="flex-grow">{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="p-3 border-t border-white/10 space-y-1">
        <a href="/" target="_blank" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-blue-100 hover:bg-white/10 hover:text-white">
          <ExternalLink size={18} /> View website
        </a>
        <button type="button" onClick={logout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-blue-100 hover:bg-white/10 hover:text-white">
          <LogOut size={18} /> Log out
        </button>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen bg-gray-50 lg:pl-64">
      {/* Desktop sidebar */}
      <aside className="hidden lg:block fixed inset-y-0 left-0 w-64 bg-pdm-blue z-30">{nav}</aside>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden fixed inset-0 z-50">
          <button type="button" className="absolute inset-0 bg-black/40" aria-label="Close menu" onClick={() => setOpen(false)} />
          <aside className="relative w-72 max-w-[85vw] h-full bg-pdm-blue shadow-xl">
            <button type="button" onClick={() => setOpen(false)} className="absolute top-4 right-3 text-white p-1" aria-label="Close menu">
              <X size={22} />
            </button>
            {nav}
          </aside>
        </div>
      )}

      <header className="sticky top-0 z-20 bg-white border-b border-gray-200 h-16 flex items-center gap-3 px-4 sm:px-6">
        <button type="button" onClick={() => setOpen(true)} className="lg:hidden p-2 -ml-2 text-gray-600" aria-label="Open menu">
          <Menu size={24} />
        </button>
        <div className="flex-grow" />
        {newCount > 0 && (
          <Link href="/admin" className="hidden sm:inline-flex text-xs font-semibold bg-pdm-green/10 text-pdm-green px-3 py-1 rounded-full">
            {newCount} new response{newCount === 1 ? "" : "s"}
          </Link>
        )}
        <div className="text-right leading-tight">
          <p className="text-sm font-semibold text-pdm-dark">{admin.name || "Admin"}</p>
          <p className="text-xs text-gray-500 truncate max-w-[12rem]">{admin.email}</p>
        </div>
      </header>

      <main className="p-4 sm:p-6 lg:p-8 max-w-6xl">{children}</main>
    </div>
  );
}
