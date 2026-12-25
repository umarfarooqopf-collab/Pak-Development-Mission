import { redirect } from "next/navigation";

// The login form lives at /admin.
export default function AdminLoginRedirect() {
  redirect("/admin");
}
