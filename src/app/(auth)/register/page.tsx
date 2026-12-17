import type { Metadata } from "next";
import { RegisterScreen } from "@/features/auth/screens/register-screen";

export const metadata: Metadata = {
  title: "Register | Zexa Better Auth",
  description: "Create a new account",
};

export default function RegisterPage() {
  return <RegisterScreen />;
}
