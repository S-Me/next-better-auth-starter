"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import useSWR from "swr";
import { format } from "date-fns";
import {
  Ban,
  Check,
  CheckCircle,
  Mail,
  Search,
  Shield,
  User,
  UserPlus,
  Users,
  X,
  XCircle,
} from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/table";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/shared/ui/tooltip";
import { Skeleton } from "@/shared/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/shared/ui/select";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/shared/ui/pagination";
import { UserWithDetails } from "@/features/auth/services/users";
import { GithubIcon, GoogleIcon } from "@/shared/ui/icons";
import { UserActions } from "../components/user-actions";
import { UserAddDialog } from "../components/user-add-dialog";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

const getAccountIcon = (account: string) => {
  switch (account) {
    case "credential":
      return <Mail className="h-3.5 w-3.5 text-muted-foreground" />;
    case "github":
      return <GithubIcon className="h-3.5 w-3.5 text-muted-foreground" />;
    case "google":
      return <GoogleIcon className="h-3.5 w-3.5 text-muted-foreground" />;
    default:
      return null;
  }
};

const COLUMNS = [
  { label: "User", className: "" },
  { label: "Verification", className: "" },
  { label: "Providers", className: "" },
  { label: "Role", className: "" },
  { label: "Status", className: "" },
  { label: "Last Sign In", className: "" },
  { label: "Created", className: "" },
  { label: "Actions", className: "w-[72px] text-right" },
];

function TableSkeletonRows({ rows = 4 }: { rows?: number }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, index) => (
        <TableRow key={index} className="border-border/40">
          <TableCell className="px-4 py-3.5">
            <div className="flex items-center gap-3">
              <Skeleton className="h-9 w-9 rounded-full" />
              <div className="space-y-1.5">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-3 w-36" />
              </div>
            </div>
          </TableCell>
          <TableCell className="px-4 py-3.5">
            <Skeleton className="h-6 w-20 rounded-full" />
          </TableCell>
          <TableCell className="px-4 py-3.5">
            <div className="flex -space-x-1.5">
              <Skeleton className="h-7 w-7 rounded-full" />
              <Skeleton className="h-7 w-7 rounded-full" />
            </div>
          </TableCell>
          <TableCell className="px-4 py-3.5">
            <Skeleton className="h-6 w-16 rounded-full" />
          </TableCell>
          <TableCell className="px-4 py-3.5">
            <Skeleton className="h-6 w-16 rounded-full" />
          </TableCell>
          <TableCell className="px-4 py-3.5">
            <Skeleton className="h-4 w-28" />
          </TableCell>
          <TableCell className="px-4 py-3.5">
            <Skeleton className="h-4 w-28" />
          </TableCell>
          <TableCell className="px-4 py-3.5 text-right">
            <Skeleton className="ml-auto h-8 w-8 rounded-lg" />
          </TableCell>
        </TableRow>
      ))}
    </>
  );
}

export function UsersTable() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const [role, setRole] = useState(searchParams.get("role") || "all");
  const [email, setEmail] = useState(searchParams.get("email") || "");
  const [debouncedEmail, setDebouncedEmail] = useState(email);
  const [page, setPage] = useState(Number(searchParams.get("page")) || 1);
  const limit = 10;

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedEmail(email);
    }, 300);
    return () => clearTimeout(timer);
  }, [email]);

  useEffect(() => {
    const params = new URLSearchParams();
    if (role && role !== "all") params.set("role", role);
    if (debouncedEmail) params.set("email", debouncedEmail);
    if (page) params.set("page", String(page));
    params.set("limit", String(limit));
    router.replace(`?${params.toString()}`);
  }, [role, debouncedEmail, page, router]);

  const swrKey = useMemo(() => {
    const params = new URLSearchParams();
    if (role && role !== "all") params.set("role", role);
    if (debouncedEmail) params.set("email", debouncedEmail);
    params.set("page", String(page));
    params.set("limit", String(limit));
    return `/api/admin/users?${params.toString()}`;
  }, [role, debouncedEmail, page, limit]);

  const { data, error, mutate, isLoading } = useSWR(swrKey, fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 2000,
  });

  const handleActionComplete = () => {
    mutate();
  };

  const toolbar = (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-2.5">
        {/* Search by email */}
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by email..."
            className="h-9 w-56 rounded-lg border border-border/60 bg-background pl-9 pr-8 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary/50 focus:outline-none sm:w-64"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setPage(1);
            }}
          />
          {email && (
            <button
              type="button"
              onClick={() => {
                setEmail("");
                setPage(1);
              }}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Role filter */}
        <Select
          value={role}
          onValueChange={(v) => {
            setRole(v);
            setPage(1);
          }}
        >
          <SelectTrigger className="h-9 w-[145px] rounded-lg border-border/60 bg-background text-sm">
            <span className="flex items-center gap-2">
              {role === "all" ? (
                <Users className="h-3.5 w-3.5 text-primary" />
              ) : role === "admin" ? (
                <Shield className="h-3.5 w-3.5 text-primary" />
              ) : (
                <User className="h-3.5 w-3.5 text-primary" />
              )}
              <span>
                {role === "all"
                  ? "All Roles"
                  : role.charAt(0).toUpperCase() + role.slice(1)}
              </span>
            </span>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">
              <span className="flex items-center gap-2">
                <Users className="h-3.5 w-3.5" />
                All Roles
              </span>
            </SelectItem>
            <SelectItem value="admin">
              <span className="flex items-center gap-2">
                <Shield className="h-3.5 w-3.5" />
                Admin
              </span>
            </SelectItem>
            <SelectItem value="user">
              <span className="flex items-center gap-2">
                <User className="h-3.5 w-3.5" />
                User
              </span>
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Add User CTA */}
      <button
        type="button"
        onClick={() => setIsAddDialogOpen(true)}
        className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground shadow-xs transition-opacity hover:opacity-90"
      >
        <UserPlus className="h-4 w-4" />
        Add User
      </button>
    </div>
  );

  if (error) {
    return (
      <div className="rounded-2xl border border-red-500/30 bg-red-500/5 p-6 text-sm text-red-600 dark:text-red-400">
        Failed to load users. Please refresh and try again.
      </div>
    );
  }

  if (!data) {
    return (
      <div className="space-y-4">
        {toolbar}
        <div className="overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm">
          <Table className="text-sm">
            <TableHeader className="bg-muted/30">
              <TableRow className="border-border/40 hover:bg-transparent">
                {COLUMNS.map((col) => (
                  <TableHead
                    key={col.label}
                    className={`px-4 py-3 text-xs font-medium text-muted-foreground ${col.className}`}
                  >
                    {col.label}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableSkeletonRows rows={4} />
            </TableBody>
          </Table>
        </div>
      </div>
    );
  }

  const { users, total, totalPages } = data;

  const renderPagination = () => {
    if (totalPages <= 1) return null;
    const pageNumbers = [];
    const maxPagesToShow = 5;
    let startPage = Math.max(1, page - 2);
    let endPage = Math.min(totalPages, page + 2);
    if (endPage - startPage < maxPagesToShow - 1) {
      if (startPage === 1) {
        endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);
      } else if (endPage === totalPages) {
        startPage = Math.max(1, endPage - maxPagesToShow + 1);
      }
    }
    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }

    return (
      <Pagination className="mx-0 w-auto">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              aria-disabled={page === 1}
              tabIndex={page === 1 ? -1 : 0}
              className={
                page === 1
                  ? "pointer-events-none opacity-50"
                  : "cursor-pointer"
              }
            />
          </PaginationItem>
          {startPage > 1 && (
            <>
              <PaginationItem>
                <PaginationLink
                  className="cursor-pointer"
                  onClick={() => setPage(1)}
                >
                  1
                </PaginationLink>
              </PaginationItem>
              {startPage > 2 && <PaginationEllipsis />}
            </>
          )}
          {pageNumbers.map((pNum) => (
            <PaginationItem key={pNum}>
              <PaginationLink
                isActive={pNum === page}
                className="cursor-pointer"
                onClick={() => setPage(pNum)}
              >
                {pNum}
              </PaginationLink>
            </PaginationItem>
          ))}
          {endPage < totalPages && (
            <>
              {endPage < totalPages - 1 && <PaginationEllipsis />}
              <PaginationItem>
                <PaginationLink
                  className="cursor-pointer"
                  onClick={() => setPage(totalPages)}
                >
                  {totalPages}
                </PaginationLink>
              </PaginationItem>
            </>
          )}
          <PaginationItem>
            <PaginationNext
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              aria-disabled={page === totalPages}
              tabIndex={page === totalPages ? -1 : 0}
              className={
                page === totalPages
                  ? "pointer-events-none opacity-50"
                  : "cursor-pointer"
              }
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    );
  };

  return (
    <div className="space-y-4">
      {toolbar}

      <div className="overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm">
        <Table className="text-sm">
          <TableHeader className="bg-muted/30">
            <TableRow className="border-border/40 hover:bg-transparent">
              {COLUMNS.map((col) => (
                <TableHead
                  key={col.label}
                  className={`px-4 py-3 text-xs font-medium text-muted-foreground ${col.className}`}
                >
                  {col.label}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableSkeletonRows rows={4} />
            ) : users.length === 0 ? (
              <TableRow className="hover:bg-transparent">
                <TableCell
                  colSpan={COLUMNS.length}
                  className="px-4 py-12 text-center text-sm text-muted-foreground"
                >
                  No users found matching your current filters.
                </TableCell>
              </TableRow>
            ) : (
              users.map((user: UserWithDetails) => (
                <TableRow
                  key={user.id}
                  className="border-border/40 transition-colors hover:bg-muted/20"
                >
                  <TableCell className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9 border border-border/60">
                        <AvatarImage src={user.avatarUrl} alt={user.name} />
                        <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
                          {user.name.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-foreground">
                          {user.name}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {user.email.replace(/^[^@]+/, (match) =>
                            "*".repeat(match.length),
                          )}
                        </span>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell className="px-4 py-3.5">
                    {user.verified ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                        <CheckCircle className="h-3 w-3" />
                        Verified
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-600 dark:text-amber-400">
                        <XCircle className="h-3 w-3" />
                        Unverified
                      </span>
                    )}
                  </TableCell>

                  <TableCell className="px-4 py-3.5">
                    <div className="flex -space-x-1.5">
                      {user.accounts.map((account) => (
                        <div
                          key={account}
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-border/60 bg-muted/60"
                          title={account}
                        >
                          {getAccountIcon(account)}
                        </div>
                      ))}
                    </div>
                  </TableCell>

                  <TableCell className="px-4 py-3.5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                        user.role === "admin"
                          ? "border-purple-500/30 bg-purple-500/10 text-purple-600 dark:text-purple-400"
                          : "border-border/60 bg-muted/40 text-foreground/80"
                      }`}
                    >
                      {user.role === "admin" ? (
                        <Shield className="h-3 w-3 text-purple-500" />
                      ) : (
                        <User className="h-3 w-3 text-primary" />
                      )}
                      {user.role
                        ? user.role.charAt(0).toUpperCase() + user.role.slice(1)
                        : "User"}
                    </span>
                  </TableCell>

                  <TableCell className="px-4 py-3.5">
                    {user.banned ? (
                      <div className="flex flex-col gap-1">
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <span className="inline-flex w-fit cursor-help items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-2.5 py-0.5 text-xs font-medium text-red-600 dark:text-red-400">
                              <Ban className="h-3 w-3" />
                              Banned
                            </span>
                          </TooltipTrigger>
                          {user.banReason && (
                            <TooltipContent>
                              Reason: {user.banReason}
                            </TooltipContent>
                          )}
                        </Tooltip>
                        {user.banExpires && (
                          <span className="text-[11px] text-muted-foreground">
                            Expires: {format(user.banExpires, "MMM d, yyyy")}
                          </span>
                        )}
                      </div>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                        <Check className="h-3 w-3" />
                        Active
                      </span>
                    )}
                  </TableCell>

                  <TableCell className="px-4 py-3.5 text-xs text-muted-foreground">
                    {user.lastSignIn
                      ? format(user.lastSignIn, "MMM d, yyyy 'at' h:mm a")
                      : "Never"}
                  </TableCell>

                  <TableCell className="px-4 py-3.5 text-xs text-muted-foreground">
                    {format(user.createdAt, "MMM d, yyyy 'at' h:mm a")}
                  </TableCell>

                  <TableCell className="px-4 py-3.5 text-right">
                    <UserActions
                      user={user}
                      onActionComplete={handleActionComplete}
                    />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-col items-center justify-between gap-3 px-1 sm:flex-row">
        <div className="text-xs text-muted-foreground">
          Showing <span className="font-medium text-foreground">{users.length}</span>{" "}
          of <span className="font-medium text-foreground">{total}</span> users
        </div>
        {renderPagination()}
      </div>

      <UserAddDialog
        isOpen={isAddDialogOpen}
        onClose={() => setIsAddDialogOpen(false)}
        onSuccess={() => mutate()}
      />
    </div>
  );
}