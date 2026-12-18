import { Code2, Database, Layers, ShieldCheck } from "lucide-react";

const stackCategories = [
  {
    title: "Framework & Language",
    icon: Layers,
    items: [
      { name: "Next.js 16", role: "App Router & RSC" },
      { name: "TypeScript", role: "End-to-end safety" },
    ],
  },
  {
    title: "Auth & Database",
    icon: Database,
    items: [
      { name: "Better Auth", role: "Sessions & RBAC" },
      { name: "PostgreSQL", role: "Relational DB" },
      { name: "Drizzle ORM", role: "Type-safe queries" },
    ],
  },
  {
    title: "UI & Validation",
    icon: Code2,
    items: [
      { name: "Tailwind CSS", role: "Utility styling" },
      { name: "shadcn/ui", role: "Accessible components" },
      { name: "React Hook Form", role: "Form state" },
      { name: "Zod", role: "Schema validation" },
    ],
  },
];

export function TechStackSection() {
  return (
    <section id="stack" className="relative border-y border-border/40 bg-muted/20">
      <div className="container mx-auto px-4 py-16 lg:py-24">
        {/* Header */}
        <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
              <ShieldCheck className="h-3.5 w-3.5" />
              Tech Stack
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Modern, boringly reliable tools
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground sm:text-base">
            Every dependency is chosen for type safety, security, and fast
            iteration.
          </p>
        </div>

        {/* Categorized Stack Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {stackCategories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.title}
                className="rounded-2xl border border-border/60 bg-card p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-md"
              >
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/60 bg-muted/50 text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-semibold tracking-tight">
                    {category.title}
                  </h3>
                </div>

                <ul className="space-y-3">
                  {category.items.map((tech) => (
                    <li
                      key={tech.name}
                      className="flex items-center justify-between gap-3 rounded-lg border border-border/40 bg-muted/30 px-3.5 py-2.5 transition-colors hover:border-border hover:bg-muted/60"
                    >
                      <span className="text-sm font-medium text-foreground">
                        {tech.name}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {tech.role}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}