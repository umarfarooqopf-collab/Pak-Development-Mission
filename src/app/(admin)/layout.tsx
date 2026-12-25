import type { Metadata } from "next";
import { getSession } from "@/lib/auth";
import { responseCounts } from "@/lib/responses";
import { AdminShell } from "@/components/admin/admin-shell";

export const metadata: Metadata = {
  title: "Admin | Pak Development Mission",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await getSession();
  // Not logged in: /admin shows the login form; every other admin page redirects there.
  if (!admin) return <>{children}</>;
  const newCount = await Promise.all([responseCounts("volunteers"), responseCounts("messages")])
    .then(([v, m]) => v.new + m.new)
    .catch(() => 0);
  return (
    <AdminShell admin={admin} newCount={newCount}>
      {children}
    </AdminShell>
  );
}
