import Link from "next/link";
import { ArrowLeft, Check, ShieldCheck } from "lucide-react";

const highlights = [
  "Session management & email verification",
  "Role-based access control (RBAC) built in",
  "Type-safe PostgreSQL with Drizzle ORM",
  "Pre-built admin panel & user management",
];

interface AuthShellProps {
  title: string;
  description: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}

export function AuthShell({
  title,
  description,
  children,
  footer,
}: AuthShellProps) {
  return (
    <div className="grid min-h-screen w-full bg-background lg:grid-cols-2">
      {/* Left Column: Brand & Highlights (Desktop) */}
      <div className="relative hidden flex-col justify-between overflow-hidden border-r border-border/40 bg-muted/20 p-10 lg:flex">
        {/* Subtle background grid & glow matching Hero */}
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:28px_28px]" />
        <div className="pointer-events-none absolute -left-24 top-0 -z-10 h-[380px] w-[500px] rounded-full bg-primary/10 blur-[120px]" />

        {/* Brand */}
        <Link
          href="/"
          className="inline-flex w-fit items-center gap-2.5 text-base font-semibold tracking-tight"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border/60 bg-background text-primary shadow-sm">
            <ShieldCheck className="h-4 w-4" />
          </span>
          Next Better Auth Starter
        </Link>

        {/* Center Pitch */}
        <div className="max-w-md space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Production-Ready Auth
            </p>
            <h2 className="text-3xl font-bold tracking-tight">
              Skip the boilerplate. Ship secure apps faster.
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Everything you need for modern authentication, user management,
              and role-based permissions in one clean Next.js 16 starter.
            </p>
          </div>

          <ul className="space-y-3">
            {highlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-sm text-foreground/90"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Check className="h-3 w-3" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom Note */}
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Next Better Auth Starter
        </p>
      </div>

      {/* Right Column: Auth Form */}
      <div className="relative flex flex-col justify-between p-6 sm:p-10">
        {/* Top Row: Back Link & Mobile Brand */}
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold lg:hidden"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-border/60 bg-muted/50 text-primary">
              <ShieldCheck className="h-4 w-4" />
            </span>
            Auth Starter
          </Link>
        </div>

        {/* Form Container */}
        <div className="mx-auto my-auto w-full max-w-sm space-y-6 py-8">
          <div className="space-y-2 text-center sm:text-left">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {title}
            </h1>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>

          <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
            {children}
          </div>

          <div className="text-center text-sm text-muted-foreground">
            {footer}
          </div>
        </div>

        <div className="hidden h-4 lg:block" />
      </div>
    </div>
  );
}