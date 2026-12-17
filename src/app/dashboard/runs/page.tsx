import type { Metadata } from "next";
import { RunsScreen } from "@/features/runs/screens/runs-screen";

export const metadata: Metadata = {
  title: "Runs | Dashboard",
  description: "Agent execution history",
};

export default function RunsPage() {
  return <RunsScreen />;
}
