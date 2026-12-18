import type { Metadata } from "next";
import { LoginScreen } from "@/features/auth/screens/login-screen";

export const metadata: Metadata = {
  title: "Sign In | Next Better Auth Starter",
  description: "Sign in to your account",
};

export default function LoginPage() {
  return <LoginScreen />;
}