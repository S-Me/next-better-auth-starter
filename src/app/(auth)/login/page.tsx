import type { Metadata } from "next";
import { LoginScreen } from "@/features/auth/screens/login-screen";

export const metadata: Metadata = {
  title: "Login | Zexa Better Auth",
  description: "Sign in to your account",
};

export default function LoginPage() {
  return <LoginScreen />;
}
