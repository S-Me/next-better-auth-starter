import { redirect } from "next/navigation";
import { DashboardShell } from "@/shared/components/dashboard-shell";
import { requireSession } from "@/features/auth/guard";

const NAV = [
  { href: "/dashboard", label: "Overview", icon: "Home" },
];

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  try {
    await requireSession();
  } catch {
    return redirect("/login");
  }

  return (
    <DashboardShell rootHref="/dashboard" rootLabel="Dashboard" navItems={NAV} settingsHref="/dashboard/settings">
      {children}
    </DashboardShell>
  );
}