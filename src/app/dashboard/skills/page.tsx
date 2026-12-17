import type { Metadata } from "next";
import { SkillsScreen } from "@/features/skills/screens/skills-screen";

export const metadata: Metadata = {
  title: "Skills | Dashboard",
  description: "Reusable prompt/procedure bundles for agents",
};

export default function SkillsPage() {
  return <SkillsScreen />;
}
