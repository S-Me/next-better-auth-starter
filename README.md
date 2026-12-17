# Next Better Auth Starter

A production-ready Next.js starter with Better Auth, role-based access control (RBAC), Drizzle ORM, self-hosted PostgreSQL, and a feature-sliced architecture. Built for cloning into future projects.

## ✨ Features

### 🔐 Authentication
- Email & Password Authentication with email verification
- Session Management with secure token handling
- Account Linking support
- Role-based Access Control (`admin`, `user`, `viewer`)

### 👥 User Management
- User Registration & Login with form validation
- Email Verification system
- Profile Management
- User Banning/Unbanning with expiration dates
- Session Revocation for security

### 🛡️ Admin Dashboard
- User Management Interface (view, edit, ban/unban users)
- Role Assignment (manage user permissions)
- User Actions (delete users, revoke sessions)
- Responsive Admin UI

### 🎨 UI/UX
- Modern Design System with Tailwind CSS
- Responsive Layout for all devices
- Component Library with Radix UI primitives
- Form Validation with React Hook Form + Zod
- Toast Notifications for user feedback

## 🛠️ Tech Stack

- **Framework:** Next.js 16 with App Router
- **Authentication:** Better Auth
- **Database:** PostgreSQL with Drizzle ORM
- **Styling:** Tailwind CSS
- **UI Components:** Radix UI
- **Form Handling:** React Hook Form
- **Validation:** Zod
- **Email:** Resend
- **TypeScript:** Full type safety

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- Resend account (optional, for email functionality)
- PostgreSQL database (self-hosted, Docker, or [Neon](https://neon.com/signup?refcode=NFOMU028))

### Installation

1. **Clone the repository**
    ```bash
    git clone <repository-url>
    cd next-better-auth-starter
    ```

2. **Install dependencies**
    ```bash
    pnpm install
    ```

3. **Environment Setup**

   Copy `.env.example` to `.env` and fill in the values:
    ```bash
    cp .env.example .env
    ```

   Required variables:
    ```env
    DATABASE_URL=postgres://user:pass@localhost:5432/app
    BETTER_AUTH_SECRET=<generated-secret>
    BETTER_AUTH_URL=http://localhost:3000
    ```

4. **Database Setup**
    ```bash
    pnpm db:generate
    pnpm db:migrate
    ```

5. **Start Development Server**
    ```bash
    pnpm dev
    ```

Visit `http://localhost:3000`.

## 🐳 Run with Docker Compose

Run both the app and PostgreSQL locally:

```yaml
services:
  db:
    image: postgres:17-alpine
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: app
      POSTGRES_DB: app
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data

  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgres://app:app@db:5432/app
      BETTER_AUTH_SECRET: change-me
      BETTER_AUTH_URL: http://localhost:3000
    depends_on:
      - db

volumes:
  pgdata:
```

Start it:
```bash
docker compose up -d
```

If using an external database manager like Wharf, point `DATABASE_URL` to its host port instead.

## 📁 Project Structure

Feature-sliced architecture: routes stay thin in `app/`, business logic lives in self-contained `features/`, and anything cross-feature goes to `shared/`.

```
src/
├── app/                      # Next.js routes ONLY (thin files)
│   ├── (auth)/               # /login, /register — render auth screens
│   ├── admin/                # Admin area (user:manage permission)
│   ├── dashboard/            # Dashboard shell
│   └── api/                  # auth/[...all], admin/users
├── features/
│   ├── auth/                 # access-control.ts, permissions.ts, guard.ts,
│   │                         # services/, components/, screens/, hooks/
│   └── <new-feature>/        # components/ screens/ hooks/ services/ repository/ types.ts
├── shared/
│   ├── ui/                   # shadcn/radix primitives
│   ├── components/           # shell + overview chrome
│   ├── lib/                  # db, utils, config, email, crypto
│   └── hooks/                # use-mobile and friends
└── db/
    └── schema.ts             # Drizzle schema (core tables)
```

### Rules of the road

- Only thin `app/**/page.tsx` / `route.ts` files import from `features/**/screens` or `services`.
- Never import server-only code into `"use client"` files.
- Features never import each other's internals — shared code goes to `src/shared/`.
- Ownership checks (`resource.userId === user.id`) live inside each feature's repository/service.

### RBAC (Better Auth access control)

`src/features/auth/access-control.ts` defines the central statements and roles:

| Role | Permissions |
|------|-------------|
| `admin` | all permissions incl. `user:manage` |
| `user` | standard authenticated access |
| `viewer` | read-only |

Server guards in `src/features/auth/guard.ts`:

- `requireSession()` — any authenticated user
- `requirePermission({ ... })` — statement-based check
- `requireAdmin()` — `user:manage` only

## 🧩 How to Add a New Feature

1. Create `src/features/<name>/` with `components/`, `screens/`, `hooks/`, `services/`, `repository/`, `types.ts`.
2. Add its tables in `src/db/schema.ts` (reference `user.id` only; never edit Better Auth tables).
3. Run `pnpm db:generate` and `pnpm db:migrate`.
4. Add a thin API route under `src/app/api/<name>/route.ts` calling `services/`.
5. Add a thin page under `src/app/dashboard/<name>/page.tsx` rendering `screens/`.
6. Add the link in `src/shared/components/app-sidebar.tsx`.

To delete a feature: remove its `features/<name>/` folder, its `app/` routes, its schema section, and generate a migration dropping only its tables.

## 🔧 Available Scripts

- `pnpm dev` — Start development server
- `pnpm build` — Build for production
- `pnpm start` — Start production server
- `pnpm lint` — Run ESLint
- `pnpm db:generate` — Generate database migrations
- `pnpm db:migrate` — Run database migrations
- `pnpm db:push` — Push schema to database
- `pnpm db:studio` — Open Drizzle Studio

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Commit your changes: `git commit -m "feat(scope): short description"`
4. Push to the branch and open a Pull Request

Please keep changes focused (one feature or fix per PR) and run:
```bash
pnpm exec tsc --noEmit
pnpm test
```

## 💖 Sponsorship

If this starter saves you time and you'd like to support ongoing maintenance, you can sponsor the project:

[Sponsor S-Me on GitHub](https://github.com/sponsors/S-Me)