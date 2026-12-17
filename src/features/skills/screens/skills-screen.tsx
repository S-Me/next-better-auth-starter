import { Sparkles } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";

/**
 * Skills screen (placeholder). The skills feature ships with its own
 * milestone; LLM access is provided by shared/lib/llm.ts.
 */
export function SkillsScreen() {
  return (
    <div className="flex flex-col gap-4 p-4 md:p-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5" />
            Skills
          </CardTitle>
          <CardDescription>
            Reusable prompt/procedure bundles for agents. This slice is a
            placeholder — the feature lands with its own milestone.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Nothing here yet. LLM access is ready in
            <code className="mx-1 rounded bg-muted px-1 py-0.5 text-xs">shared/lib/llm</code>
            .
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
