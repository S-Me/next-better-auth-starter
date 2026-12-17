"use client";

import { PlayCircle } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { Badge } from "@/shared/ui/badge";
import { Skeleton } from "@/shared/ui/skeleton";
import { useRuns } from "../hooks/use-runs";

/**
 * Runs screen (scaffold). Demonstrates the slice flow:
 * screen -> hooks/use-runs (SWR) -> /api/runs (RBAC-guarded).
 */
export function RunsScreen() {
  const { runs, error, isLoading } = useRuns();

  return (
    <div className="flex flex-col gap-4 p-4 md:p-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PlayCircle className="h-5 w-5" />
            Runs
          </CardTitle>
          <CardDescription>
            Read-only execution history (permission{" "}
            <code className="rounded bg-muted px-1 py-0.5 text-xs">
              run:read
            </code>
            ).
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <Skeleton className="h-10 w-full" />
          ) : error ? (
            <p className="text-sm text-destructive">
              Unable to load runs: {error.message}
            </p>
          ) : runs.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No runs yet — agent execution lands with the agents milestone.
            </p>
          ) : (
            <ul className="space-y-2">
              {runs.map((run) => (
                <li
                  key={run.id}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <p className="text-sm font-medium">{run.id}</p>
                  <Badge variant="outline">{run.status}</Badge>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
