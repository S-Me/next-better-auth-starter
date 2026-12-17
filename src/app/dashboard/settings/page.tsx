import type { Metadata } from "next";
import { SettingsScreen } from "@/features/auth/screens/settings-screen";

export const metadata: Metadata = {
  title: "Settings | Dashboard",
  description: "Account and session settings",
};

export default function SettingsPage() {
  return <SettingsScreen />;
}
