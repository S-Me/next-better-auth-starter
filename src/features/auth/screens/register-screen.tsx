"use client";

import Link from "next/link";
import { Card, CardContent } from "@/shared/ui/card";
import RegisterForm from "../components/register-form";
import { SocialAuthButtons } from "../components/auth-actions";
import { GalleryVerticalEnd } from "lucide-react";

/**
 * Full body of the /register page. Rendered by the thin route file
 * src/app/(auth)/register/page.tsx.
 */
export const RegisterScreen = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-100">
      <div className="flex flex-col items-center w-full max-w-md gap-6">
        <a href="#" className="flex items-center gap-2 self-center font-medium">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <GalleryVerticalEnd className="size-4" />
          </div>
          Zexa Better Auth
        </a>
        <Card className="w-full">
          <CardContent className="flex flex-col gap-4 pt-6">
            <RegisterForm />
            <div className="flex items-center my-2">
              <div className="flex-1 h-px bg-muted-foreground/30" />
              <span className="mx-3 text-muted-foreground text-xs font-medium">
                OR
              </span>
              <div className="flex-1 h-px bg-muted-foreground/30" />
            </div>
            <SocialAuthButtons />
            <div className="text-center text-sm mt-4">
              Already have an account?{" "}
              <Link
                href="/login"
                className="text-primary underline hover:no-underline font-medium"
              >
                Login
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RegisterScreen;
