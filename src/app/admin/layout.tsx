import { notFound } from "next/navigation";
import { DashboardShell } from "@/shared/components/dashboard-shell";
import { requireAdmin } from "@/features/auth/guard";

const ADMIN_NAV = [
  { href: "/admin/users", label: "Users", icon: "Users" },
];

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // RBAC guard: admin area requires the `user: manage` permission.
  // Unauthenticated or non-admin users get a 404, as before.
  try {
    await requireAdmin();
  } catch {
    return notFound();
  }

  return (
    <DashboardShell
  rootHref="/admin"
  rootLabel="Admin"
  navItems={[{ href: "/admin/users", label: "Users", icon: "User" }]}
  settingsHref="/dashboard/settings"
>
  {children}
</DashboardShell>
  );
}
