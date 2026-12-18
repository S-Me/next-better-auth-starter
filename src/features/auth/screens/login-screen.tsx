"use client";

import Link from "next/link";
import LoginForm from "../components/login-form";
import { SocialAuthButtons } from "../components/auth-actions";
import { AuthShell } from "./auth-shell";

/**
 * Full body of the /login page. Rendered by the thin route file
 * src/app/(auth)/login/page.tsx.
 */
export const LoginScreen = () => {
  return (
    <AuthShell
      title="Welcome back"
      description="Sign in to your account to continue to your dashboard."
      footer={
        <>
          Not registered?{" "}
          <Link
            href="/register"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Create an account
          </Link>
        </>
      }
    >
      <div className="flex flex-col gap-5">
        <LoginForm />

        <div className="relative flex items-center">
          <div className="flex-1 border-t border-border/60" />
          <span className="px-3 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            Or continue with
          </span>
          <div className="flex-1 border-t border-border/60" />
        </div>

        <SocialAuthButtons />
      </div>
    </AuthShell>
  );
};

export default LoginScreen;