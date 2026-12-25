import { requireAdmin } from "@/lib/auth";
import { PasswordForm } from "@/components/admin/password-form";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const admin = await requireAdmin();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-pdm-dark">My account</h1>
        <p className="text-gray-500 mt-1">Signed in as {admin.email}</p>
      </div>
      <h2 className="text-lg font-semibold text-pdm-dark">Change password</h2>
      <PasswordForm />
    </div>
  );
}
