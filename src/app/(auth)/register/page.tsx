import type { Metadata } from "next";
import { RegisterScreen } from "@/features/auth/screens/register-screen";

export const metadata: Metadata = {
  title: "Sign Up | Next Better Auth Starter",
  description: "Create a new account",
};

export default function RegisterPage() {
  return <RegisterScreen />;
}