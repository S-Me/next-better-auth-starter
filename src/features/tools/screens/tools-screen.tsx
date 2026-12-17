import { Wrench } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";

/**
 * Tools screen (placeholder). The tools feature ships with its own
 * milestone; the shared search/browser clients in shared/lib are its
 * backing infrastructure.
 */
export function ToolsScreen() {
  return (
    <div className="flex flex-col gap-4 p-4 md:p-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wrench className="h-5 w-5" />
            Tools
          </CardTitle>
          <CardDescription>
            Callable capabilities for agents (web search, browsing, ...).
            This slice is a placeholder — the feature lands with its own
            milestone.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Nothing here yet. Infrastructure is ready in
            <code className="mx-1 rounded bg-muted px-1 py-0.5 text-xs">shared/lib/search</code>
            and
            <code className="mx-1 rounded bg-muted px-1 py-0.5 text-xs">shared/lib/browser</code>
            .
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
