import type { Metadata } from "next";
import { ToolsScreen } from "@/features/tools/screens/tools-screen";

export const metadata: Metadata = {
  title: "Tools | Dashboard",
  description: "Callable capabilities for agents",
};

export default function ToolsPage() {
  return <ToolsScreen />;
}
