"use client";

import { Bot } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { Badge } from "@/shared/ui/badge";
import { Skeleton } from "@/shared/ui/skeleton";
import { useAgents } from "../hooks/use-agents";

/**
 * Agents screen (scaffold). Demonstrates the slice flow:
 * screen -> hooks/use-agents (SWR) -> /api/agents (RBAC-guarded).
 */
export function AgentsScreen() {
  const { agents, error, isLoading } = useAgents();

  return (
    <div className="flex flex-col gap-4 p-4 md:p-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-5 w-5" />
            Agents
          </CardTitle>
          <CardDescription>
            Create and run AI agents. This slice is scaffolded and ready for
            its first milestone — the list below is served by
            <code className="mx-1 rounded bg-muted px-1 py-0.5 text-xs">
              GET /api/agents
            </code>
            behind the <code className="mx-1 rounded bg-muted px-1 py-0.5 text-xs">agent:read</code>
            permission.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          ) : error ? (
            <p className="text-sm text-destructive">
              Unable to load agents: {error.message}
            </p>
          ) : agents.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No agents yet — the feature is scaffolded and ready to build.
            </p>
          ) : (
            <ul className="space-y-2">
              {agents.map((agent) => (
                <li
                  key={agent.id}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <div>
                    <p className="text-sm font-medium">{agent.name}</p>
                    {agent.description && (
                      <p className="text-xs text-muted-foreground">
                        {agent.description}
                      </p>
                    )}
                  </div>
                  <Badge variant="outline">{agent.status}</Badge>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
