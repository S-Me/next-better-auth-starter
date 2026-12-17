"use client";

import { Button } from "@/shared/ui/button";
import { GithubIcon, GoogleIcon } from "@/shared/ui/icons";
import { signInWithGithub, signInWithGoogle } from "../services/auth-client";

/**
 * Social sign-in buttons (shared by the login and register screens).
 */
export function SocialAuthButtons() {
  return (
    <div className="flex flex-row gap-2 w-full">
      <Button
        variant="outline"
        className="w-1/2 flex items-center justify-center cursor-pointer"
        type="button"
        onClick={signInWithGoogle}
      >
        <GoogleIcon className="mr-2" />
        Google
      </Button>
      <Button
        variant="outline"
        className="w-1/2 flex items-center justify-center cursor-pointer"
        type="button"
        onClick={signInWithGithub}
      >
        <GithubIcon className="mr-2" />
        GitHub
      </Button>
    </div>
  );
}
