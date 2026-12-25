import Link from "next/link";
import { ArrowRight, FileText, FolderKanban, Images, Mail, PenSquare, Users, UsersRound } from "lucide-react";
import { getSession } from "@/lib/auth";
import { query } from "@/lib/db";
import { listResponses, responseCounts } from "@/lib/responses";
import { STATUS_LABELS, statusBadge } from "@/lib/validation";
import { LoginForm } from "@/components/admin/login-form";
import { formatWhen } from "./format";

export const dynamic = "force-dynamic";

export default async function AdminHome() {
  const admin = await getSession();
  if (!admin) return <LoginForm />;

  const [vol, msg, counts, recentVol, recentMsg] = await Promise.all([
    responseCounts("volunteers"),
    responseCounts("messages"),
    query<{ projects: number; team: number; gallery: number; news: number }>(
      `SELECT (SELECT COUNT(*) FROM projects) AS projects, (SELECT COUNT(*) FROM team_members) AS team,
              (SELECT COUNT(*) FROM gallery_items) AS gallery, (SELECT COUNT(*) FROM news_posts) AS news`,
    ).then((r) => r[0]),
    listResponses("volunteers").then((r) => r.slice(0, 5)),
    listResponses("messages").then((r) => r.slice(0, 5)),
  ]);

  const cards = [
    { href: "/admin/volunteers", label: "Volunteers", value: vol.total, note: `${vol.new} new`, icon: Users, accent: "bg-pdm-green" },
    { href: "/admin/messages", label: "Messages", value: msg.total, note: `${msg.new} new`, icon: Mail, accent: "bg-pdm-blue" },
    { href: "/admin/projects", label: "Projects", value: Number(counts.projects), note: "Manage", icon: FolderKanban, accent: "bg-amber-500" },
    { href: "/admin/team", label: "Team members", value: Number(counts.team), note: "Manage", icon: UsersRound, accent: "bg-purple-500" },
    { href: "/admin/gallery", label: "Gallery photos", value: Number(counts.gallery), note: "Manage", icon: Images, accent: "bg-rose-500" },
    { href: "/admin/news", label: "News & publications", value: Number(counts.news), note: "Manage", icon: FileText, accent: "bg-teal-500" },
  ];

  const recent = [
    ...recentVol.map((r) => ({ ...r, kind: "Volunteer", href: "/admin/volunteers" })),
    ...recentMsg.map((r) => ({ ...r, kind: "Message", href: "/admin/messages" })),
  ]
    .sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)))
    .slice(0, 6);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-pdm-dark">Welcome, {admin.name || "Admin"}</h1>
        <p className="text-gray-500 mt-1">Here is what is happening on the website.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((c) => (
          <Link key={c.href} href={c.href} className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 hover:shadow-md transition flex items-start gap-3">
            <span className={`${c.accent} text-white rounded-xl p-2.5 flex-shrink-0`}>
              <c.icon size={20} />
            </span>
            <span className="min-w-0">
              <span className="block text-2xl sm:text-3xl font-bold text-pdm-dark">{c.value}</span>
              <span className="block text-sm text-gray-600 truncate">{c.label}</span>
              <span className="block text-xs text-pdm-green font-semibold mt-1">{c.note}</span>
            </span>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="lg:col-span-2 bg-white rounded-2xl border border-gray-200">
          <h2 className="font-bold text-pdm-dark px-5 py-4 border-b border-gray-100">Latest responses</h2>
          {recent.length ? (
            <ul className="divide-y divide-gray-100">
              {recent.map((r) => (
                <li key={`${r.kind}-${r.id}`}>
                  <Link href={r.href} className="flex flex-wrap items-center gap-x-3 gap-y-1 px-5 py-3 hover:bg-gray-50">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${statusBadge[r.status]}`}>{STATUS_LABELS[r.status]}</span>
                    <span className="font-medium text-pdm-dark">{String((r as Record<string, unknown>).name ?? "")}</span>
                    <span className="text-xs text-gray-400">{r.kind}</span>
                    <span className="ml-auto text-xs text-gray-400">{formatWhen(String(r.created_at))}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-5 py-8 text-center text-gray-500 text-sm">No volunteer applications or messages yet.</p>
          )}
        </section>

        <section className="bg-white rounded-2xl border border-gray-200 p-5">
          <h2 className="font-bold text-pdm-dark mb-4">Quick actions</h2>
          <ul className="space-y-2 text-sm">
            {[
              { href: "/admin/content", label: "Edit homepage content", icon: PenSquare },
              { href: "/admin/projects/new", label: "Add a project", icon: FolderKanban },
              { href: "/admin/news/new", label: "Add news or a report", icon: FileText },
              { href: "/admin/gallery/new", label: "Add a gallery photo", icon: Images },
            ].map((a) => (
              <li key={a.href}>
                <Link href={a.href} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-pdm-green/10 text-pdm-dark">
                  <a.icon size={18} className="text-pdm-green" />
                  <span className="flex-grow">{a.label}</span>
                  <ArrowRight size={16} className="text-gray-400" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
