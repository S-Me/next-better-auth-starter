"use client";

import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Clock,
  Mail,
  Shield,
  ShieldCheck,
  User as UserIcon,
} from "lucide-react";
import { Skeleton } from "@/shared/ui/skeleton";
import { hasPermission } from "../permissions";
import { useSession } from "../hooks/use-session";

/**
 * Dashboard account/settings screen. Shows the current session identity;
 * deeper account management stays in the admin area (user:manage).
 */
export function SettingsScreen() {
  const { user, isPending } = useSession();

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : user?.email?.[0]?.toUpperCase() ?? "U";

  const canManageUsers = user
    ? hasPermission(user.role, { user: ["manage"] })
    : false;

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 p-4 md:p-6">
      {/* Page Header */}
      <div className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          Settings
        </p>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Account
        </h1>
        <p className="text-sm text-muted-foreground">
          Your profile details, verification status, and active session role.
        </p>
      </div>

      {/* Main Profile Card */}
      <div className="overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm">
        {isPending ? (
          <div className="space-y-6 p-6">
            <div className="flex items-center gap-4">
              <Skeleton className="h-14 w-14 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-4 w-56" />
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Skeleton className="h-16 rounded-xl" />
              <Skeleton className="h-16 rounded-xl" />
              <Skeleton className="h-16 rounded-xl" />
              <Skeleton className="h-16 rounded-xl" />
            </div>
          </div>
        ) : user ? (
          <>
            {/* Top Identity Banner */}
            <div className="flex flex-col items-start justify-between gap-4 border-b border-border/40 bg-muted/20 p-6 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-lg font-semibold text-primary">
                  {initials}
                </div>
                <div className="min-w-0">
                  <h2 className="truncate text-lg font-semibold tracking-tight">
                    {user.name || "Unnamed User"}
                  </h2>
                  <p className="truncate text-sm text-muted-foreground">
                    {user.email}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {user.emailVerified ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    Verified
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-600 dark:text-amber-400">
                    <Clock className="h-3.5 w-3.5" />
                    Pending Verification
                  </span>
                )}

                <span className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background px-3 py-1 text-xs font-medium capitalize text-foreground">
                  <Shield className="h-3.5 w-3.5 text-primary" />
                  {user.role || "user"}
                </span>
              </div>
            </div>

            {/* Detail Grid */}
            <dl className="grid gap-4 p-6 sm:grid-cols-2">
              <div className="rounded-xl border border-border/50 bg-muted/20 p-4">
                <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  <UserIcon className="h-3.5 w-3.5 text-primary" />
                  Full Name
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-foreground">
                  {user.name || "—"}
                </dd>
              </div>

              <div className="rounded-xl border border-border/50 bg-muted/20 p-4">
                <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  <Mail className="h-3.5 w-3.5 text-primary" />
                  Email Address
                </dt>
                <dd className="mt-1.5 truncate text-sm font-medium text-foreground">
                  {user.email}
                </dd>
              </div>

              <div className="rounded-xl border border-border/50 bg-muted/20 p-4">
                <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  <BadgeCheck className="h-3.5 w-3.5 text-primary" />
                  Email Verification
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-foreground">
                  {user.emailVerified ? "Verified" : "Pending confirmation"}
                </dd>
              </div>

              <div className="rounded-xl border border-border/50 bg-muted/20 p-4">
                <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  <Shield className="h-3.5 w-3.5 text-primary" />
                  Assigned Role
                </dt>
                <dd className="mt-1.5 text-sm font-medium capitalize text-foreground">
                  {user.role || "user"}
                </dd>
              </div>
            </dl>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center gap-3 p-10 text-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-border/60 bg-muted/50 text-muted-foreground">
              <UserIcon className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-foreground">
                Not signed in
              </p>
              <p className="text-xs text-muted-foreground">
                Sign in to view your account details and session role.
              </p>
            </div>
            <Link
              href="/login"
              className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Sign In
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </div>

      {/* Admin Access Callout */}
      {canManageUsers && (
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-primary/20 bg-primary/5 p-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-background text-primary">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div className="space-y-0.5">
              <h3 className="text-sm font-semibold text-foreground">
                Administrator Access
              </h3>
              <p className="text-xs text-muted-foreground">
                Manage users, roles, bans, and active sessions in the admin
                panel.
              </p>
            </div>
          </div>

          <Link
            href="/admin"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border/60 bg-background px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-muted/50"
          >
            Open Admin Panel
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}
    </div>
  );
}