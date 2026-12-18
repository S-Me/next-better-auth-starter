import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Shield, User, Settings, Code, BookOpen } from "lucide-react";
import Link from "next/link";

/**
 * Dashboard home content, rendered by src/app/dashboard/page.tsx inside
 * the shared DashboardShell.
 */
export function DashboardOverview() {
  const techStack = [
    "Next.js 16",
    "Better Auth",
    "PostgreSQL",
    "Drizzle ORM",
    "Tailwind CSS",
    "Radix UI",
    "TypeScript",
    "React Hook Form",
    "Zod",
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Quick Actions */}
      <Card className="mb-12">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Quick Actions
          </CardTitle>
          <CardDescription>
            Explore the starter and manage your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button
              variant="outline"
              className="h-auto p-4 flex-col gap-2"
              asChild
            >
              <Link href="/dashboard/settings">
                <User className="h-5 w-5" />
                <span>Account Settings</span>
              </Link>
            </Button>
            <Button
              variant="outline"
              className="h-auto p-4 flex-col gap-2"
              asChild
            >
              <Link href="/admin">
                <Shield className="h-5 w-5" />
                <span>Admin Panel</span>
              </Link>
            </Button>
            <Button
              variant="outline"
              className="h-auto p-4 flex-col gap-2"
              asChild
            >
              <Link
                href="https://github.com/S-Me/next-better-auth-starter"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Code className="h-5 w-5" />
                <span>View Source</span>
              </Link>
            </Button>
            <Button
              variant="outline"
              className="h-auto p-4 flex-col gap-2"
              asChild
            >
              <Link
                href="https://github.com/S-Me/next-better-auth-starter#readme"
                target="_blank"
                rel="noopener noreferrer"
              >
                <BookOpen className="h-5 w-5" />
                <span>Documentation</span>
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tech Stack */}
      <Card>
        <CardHeader>
          <CardTitle>Tech Stack</CardTitle>
          <CardDescription>
            Built with modern technologies for performance, security, and
            developer experience
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {techStack.map((tech, index) => (
              <Badge key={index} variant="outline" className="px-3 py-1">
                {tech}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}