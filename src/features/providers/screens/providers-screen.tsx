"use client";

import { KeyRound } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { Badge } from "@/shared/ui/badge";
import { Skeleton } from "@/shared/ui/skeleton";
import { useProviders } from "../hooks/use-providers";

/**
 * Providers screen (scaffold). Not routed yet — the dashboard map in the
 * target architecture lists agents/tools/skills/runs/settings; provider
 * management UI will attach to a route when its milestone lands. The
 * backing endpoint GET /api/providers is already RBAC-guarded.
 */
export function ProvidersScreen() {
  const { providers, error, isLoading } = useProviders();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <KeyRound className="h-5 w-5" />
          Providers
        </CardTitle>
        <CardDescription>
          Configure LLM/API credentials (stored encrypted via
          shared/lib/crypto).
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className="h-10 w-full" />
        ) : error ? (
          <p className="text-sm text-destructive">
            Unable to load providers: {error.message}
          </p>
        ) : providers.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No providers configured yet.
          </p>
        ) : (
          <ul className="space-y-2">
            {providers.map((provider) => (
              <li
                key={provider.id}
                className="flex items-center justify-between rounded-lg border p-3"
              >
                <p className="text-sm font-medium">{provider.name}</p>
                <Badge variant="outline">{provider.provider}</Badge>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
