"use client";

import Link from "next/link";
import { Badge } from "@/shared/ui/badge";
import { LogOut, Shield, User } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar";
import { Button } from "@/shared/ui/button";
import { authClient } from "../services/auth-client";
import { hasPermission } from "../permissions";
import { useSession } from "../hooks/use-session";

/**
 * Avatar dropdown for authenticated users (dashboard/admin panel link,
 * sign out). Admin-only items are gated by the central `user: manage`
 * permission instead of a hardcoded role string.
 */
export function UserMenu() {
  const { user } = useSession();
  const { signOut } = authClient;

  if (!user) return null;

  const isAdmin = hasPermission(user.role, { user: ["manage"] });

  return (
    <div className="flex items-center gap-3">
      {/* Admin Badge */}
      {isAdmin && (
        <Badge variant="secondary" className="hidden sm:flex items-center gap-1">
          <Shield className="h-3 w-3" />
          Admin
        </Badge>
      )}

      {/* User Menu */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-8 w-8 rounded-full">
            <Avatar className="h-8 w-8">
              <AvatarImage
                src={user.image || ""}
                alt={user.name || ""}
              />
              <AvatarFallback className="text-xs">
                {user.name?.charAt(0)?.toUpperCase() ||
                  user.email?.charAt(0)?.toUpperCase() ||
                  "U"}
              </AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" forceMount>
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium leading-none">
                {user.name || "User"}
              </p>
              <p className="text-xs leading-none text-muted-foreground">
                {user.email
                  ? user.email.replace(/^[^@]+/, "***")
                  : ""}
              </p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />

          <DropdownMenuItem asChild>
            <Link href="/dashboard" className="cursor-pointer">
              <User className="mr-2 h-4 w-4" />
              Dashboard
            </Link>
          </DropdownMenuItem>

          {/* Admin Panel Link - only for users holding user:manage */}
          {isAdmin && (
            <DropdownMenuItem asChild>
              <Link href="/admin" className="cursor-pointer">
                <Shield className="mr-2 h-4 w-4" />
                Admin Panel
              </Link>
            </DropdownMenuItem>
          )}

          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => signOut()}
            className="cursor-pointer text-destructive focus:text-destructive"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Sign Out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
