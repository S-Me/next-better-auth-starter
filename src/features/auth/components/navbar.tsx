"use client";

import { Button } from "@/shared/ui/button";
import Link from "next/link";
import { UserMenu } from "./user-menu";
import { useSession } from "../hooks/use-session";
import Image from "next/image";

const Navbar = () => {
  const { user, isPending } = useSession();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo/Brand */}
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Image
                src="/logo.png"
                alt="Zexa Logo"
                width={24}
                height={24}
                className="h-6 w-6 object-contain"
              />
            </div>
            <span className="font-bold text-xl">Zexa Better Auth Starter</span>
          </Link>

          {/* Navigation Links */}
          {user && (
            <div className="hidden md:flex items-center gap-4">
              <Link href="/dashboard">
                <Button variant="ghost" size="sm">
                  Dashboard
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          {isPending ? null : !user ? (
            <div className="flex items-center gap-2">
              <Link href="/register">
                <Button variant="ghost" size="sm">
                  Sign Up
                </Button>
              </Link>
              <Link href="/login">
                <Button size="sm">Sign In</Button>
              </Link>
            </div>
          ) : (
            <UserMenu />
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
