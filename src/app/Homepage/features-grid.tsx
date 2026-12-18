import { Shield, Users, Database, Palette, Check } from "lucide-react";

const features = [
  {
    icon: Shield,
    eyebrow: "Security",
    title: "Authentication & Authorization",
    description:
      "Complete auth system with email verification, password reset, and role-based access control out of the box.",
    items: [
      "Email & Password Auth",
      "Session Management",
      "Role-based Access",
      "Account Linking",
    ],
    span: "md:col-span-7",
  },
  {
    icon: Users,
    eyebrow: "Admin",
    title: "User Management",
    description:
      "Comprehensive user administration with advanced controls and audit capabilities.",
    items: [
      "User Registration",
      "Profile Management",
      "Ban/Unban Users",
      "Session Revocation",
    ],
    span: "md:col-span-5",
  },
  {
    icon: Database,
    eyebrow: "Data Layer",
    title: "Database & ORM",
    description:
      "Modern database setup with type-safe queries and automated migrations.",
    items: [
      "PostgreSQL",
      "Drizzle ORM",
      "Type Safety",
      "Automated Migrations",
    ],
    span: "md:col-span-5",
  },
  {
    icon: Palette,
    eyebrow: "Interface",
    title: "Modern UI/UX",
    description:
      "Beautiful, responsive design system with accessibility and dark mode built right in.",
    items: ["Tailwind CSS", "shadcn/ui", "Dark Mode", "Mobile Responsive"],
    span: "md:col-span-7",
  },
];

export function FeaturesGrid() {
  return (
    <section id="features" className="container mx-auto px-4 py-20 lg:py-28">
      {/* Section Header */}
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
          Everything Included
        </p>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Built for real production apps
        </h2>
        <p className="mt-3 text-base text-muted-foreground sm:text-lg">
          Skip weeks of plumbing. Every core layer is pre-wired, typed, and
          ready to extend.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <div
              key={feature.title}
              className={`group relative overflow-hidden rounded-2xl border border-border/60 bg-card p-6 transition-all duration-300 hover:border-primary/40 hover:shadow-lg sm:p-8 ${feature.span}`}
            >
              {/* Subtle corner glow on hover */}
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-primary/5 opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />

              <div className="relative flex h-full flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border/60 bg-muted/50 text-primary transition-colors group-hover:border-primary/30 group-hover:bg-primary/10">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-border/60 bg-muted/40 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                      {feature.eyebrow}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold tracking-tight">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {feature.description}
                    </p>
                  </div>
                </div>

                {/* Feature Chips */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {feature.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border/50 bg-muted/40 px-3 py-1.5 text-xs font-medium text-foreground/90"
                    >
                      <Check className="h-3.5 w-3.5 text-primary" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}