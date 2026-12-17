"use client";

import { Badge } from "@/shared/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { Skeleton } from "@/shared/ui/skeleton";
import { hasPermission } from "../permissions";
import { useSession } from "../hooks/use-session";

/**
 * Dashboard account/settings screen. Shows the current session identity;
 * deeper account management stays in the admin area (user:manage).
 */
export function SettingsScreen() {
  const { user, isPending } = useSession();

  return (
    <div className="flex flex-col gap-4 p-4 md:p-6">
      <Card>
        <CardHeader>
          <CardTitle>Account</CardTitle>
          <CardDescription>
            Your profile and session information.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isPending ? (
            <div className="space-y-2">
              <Skeleton className="h-5 w-48" />
              <Skeleton className="h-5 w-64" />
            </div>
          ) : user ? (
            <dl className="space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <dt className="w-24 text-muted-foreground">Name</dt>
                <dd className="font-medium">{user.name || "—"}</dd>
              </div>
              <div className="flex items-center gap-2">
                <dt className="w-24 text-muted-foreground">Email</dt>
                <dd className="font-medium">{user.email}</dd>
              </div>
              <div className="flex items-center gap-2">
                <dt className="w-24 text-muted-foreground">Verified</dt>
                <dd>
                  {user.emailVerified ? (
                    <Badge variant="secondary">verified</Badge>
                  ) : (
                    <Badge variant="outline">pending</Badge>
                  )}
                </dd>
              </div>
              <div className="flex items-center gap-2">
                <dt className="w-24 text-muted-foreground">Role</dt>
                <dd>
                  <Badge variant="outline">{user.role || "user"}</Badge>
                </dd>
              </div>
              {hasPermission(user.role, { user: ["manage"] }) && (
                <div className="flex items-center gap-2">
                  <dt className="w-24 text-muted-foreground">Admin</dt>
                  <dd className="text-muted-foreground">
                    Manage users in the{" "}
                    <a href="/admin" className="underline">
                      admin panel
                    </a>
                    .
                  </dd>
                </div>
              )}
            </dl>
          ) : (
            <p className="text-sm text-muted-foreground">
              Not signed in.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
