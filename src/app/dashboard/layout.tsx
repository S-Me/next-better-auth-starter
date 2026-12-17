import { redirect } from "next/navigation";
import { DashboardShell } from "@/shared/components/dashboard-shell";
import { requireSession } from "@/features/auth/guard";

const DASHBOARD_NAV = [
  { href: "/dashboard", label: "Overview", icon: "Home" },
  { href: "/dashboard/agents", label: "Agents", icon: "Bot" },
  { href: "/dashboard/tools", label: "Tools", icon: "Wrench" },
  { href: "/dashboard/skills", label: "Skills", icon: "Sparkles" },
  { href: "/dashboard/runs", label: "Runs", icon: "PlayCircle" },
];

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Any authenticated role (admin/user/viewer) reaches the dashboard.
  try {
    await requireSession();
  } catch {
    return redirect("/login");
  }

  return (
    <DashboardShell
      rootHref="/dashboard"
      rootLabel="Dashboard"
      rootSubtitle="v2.0.0"
      navItems={DASHBOARD_NAV}
      settingsHref="/dashboard/settings"
    >
      {children}
    </DashboardShell>
  );
}
