import type { Metadata } from "next";
import { AgentsScreen } from "@/features/agents/screens/agents-screen";

export const metadata: Metadata = {
  title: "Agents | Dashboard",
  description: "Create and run AI agents",
};

export default function AgentsPage() {
  return <AgentsScreen />;
}
