"use client";

import Link from "next/link";
import RegisterForm from "../components/register-form";
import { SocialAuthButtons } from "../components/auth-actions";
import { AuthShell } from "./auth-shell";

/**
 * Full body of the /register page. Rendered by the thin route file
 * src/app/(auth)/register/page.tsx.
 */
export const RegisterScreen = () => {
  return (
    <AuthShell
      title="Create an account"
      description="Get started with your Next Better Auth Starter account."
      footer={
        <>
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Sign in
          </Link>
        </>
      }
    >
      <div className="flex flex-col gap-5">
        <RegisterForm />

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

export default RegisterScreen;