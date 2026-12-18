"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Copy,
  Database,
  LayoutDashboard,
  Lock,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { Button } from "@/shared/ui/button";
import Link from "next/link";

const features = [
  { icon: ShieldCheck, label: "Better Auth" },
  { icon: Lock, label: "RBAC Ready" },
  { icon: Database, label: "Drizzle + PostgreSQL" },
  { icon: LayoutDashboard, label: "Admin Panel" },
];

export function HeroSection() {
  const [copied, setCopied] = useState(false);
  const cloneCommand =
    "git clone https://github.com/S-Me/next-better-auth-starter.git";

  const handleCopy = async () => {
    await navigator.clipboard.writeText(cloneCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative w-full overflow-hidden border-b border-border/40 bg-background">
      {/* Subtle background grid & glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:28px_28px]" />
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[380px] w-[700px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />

      <div className="container mx-auto px-4 py-20 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Copy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="flex flex-col items-start gap-6 lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3.5 py-1 text-xs font-medium text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Next.js • Better Auth • Drizzle ORM
            </div>

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Skip the auth boilerplate.{" "}
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Ship secure apps faster.
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              A production-ready Next.js starter wired with Better Auth,
              role-based access control, a pre-built admin panel, Drizzle ORM,
              and PostgreSQL. Clone it and focus on your product.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button size="lg" className="gap-2" asChild>
                <Link href="/dashboard">
                  View Dashboard <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="gap-2" asChild>
                <Link
                  href="https://github.com/S-Me/next-better-auth-starter"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub Repo
                </Link>
              </Button>
            </div>

            {/* Feature Pills */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-4 text-sm text-muted-foreground">
              {features.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2">
                  <Icon className="h-4 w-4 text-primary" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Interactive Terminal / Code Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-border bg-card shadow-xl overflow-hidden">
              {/* Window Top Bar */}
              <div className="flex items-center justify-between border-b border-border/60 bg-muted/40 px-4 py-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono">
                  <Terminal className="h-3.5 w-3.5" />
                  quick-start.sh
                </div>
                <button
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  aria-label="Copy clone command"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* Code Preview */}
              <div className="space-y-4 p-5 font-mono text-xs sm:text-sm">
                <div>
                  <p className="text-muted-foreground"># 1. Clone the starter</p>
                  <p className="mt-1 break-all text-foreground">
                    <span className="text-emerald-500">$</span> git clone
                    https://github.com/S-Me/next-better-auth-starter.git
                  </p>
                </div>

                <div>
                  <p className="text-muted-foreground">
                    # 2. Install & push schema
                  </p>
                  <p className="mt-1 text-foreground">
                    <span className="text-emerald-500">$</span> pnpm install && pnpm db:migrate
                  </p>
                </div>

                <div>
                  <p className="text-muted-foreground"># 3. Start dev server</p>
                  <p className="mt-1 text-foreground">
                    <span className="text-emerald-500">$</span> pnpm dev
                  </p>
                </div>

                <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-3 text-emerald-600 dark:text-emerald-400">
                  ✓ Auth, RBAC, Admin Panel & PostgreSQL ready on
                  localhost:3000
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}