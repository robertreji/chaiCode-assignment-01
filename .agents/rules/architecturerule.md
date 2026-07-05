---
trigger: always_on
---

# Architecture Rules — Karshaka App

> **MANDATORY**: All agents and contributors MUST follow these rules when writing, modifying, or generating code. Violations break the project's architecture.

---

## 1. Feature-Based Architecture (Feature-Sliced Design)

All business logic lives in `src/features/`. Each feature is a **self-contained module** with its own internal structure. The `src/app/` directory is ONLY for routing — it must stay thin.

### Feature Module Structure

When creating a new feature or extending an existing one, follow this internal structure:

```
src/features/<feature-name>/
├── index.ts                # ★ REQUIRED — barrel export (public API)
├── schemas.ts              # Zod validation schemas for this feature
├── types.ts                # TypeScript types/interfaces scoped to this feature
├── const.ts                # Constants (optional)
│
├── actions/                # Server actions ('use server')
│   └── <actionName>.ts     # One action per file
│
├── components/             # React components for this feature
│   └── <ComponentName>.tsx # One component per file
│
├── services/               # Client-side service functions
│   └── <serviceName>.ts    # Data fetching, API calls, client-side logic
│
└── utils/                  # Feature-specific helper functions (optional)
    └── <utilName>.ts
```

### Sub-Features

Features can contain nested sub-features when they grow in scope. Each sub-feature follows the same structure:

```
src/features/admin/
├── index.ts                    # Barrel for the top-level admin module
├── header.tsx                  # Simple top-level components are OK here
├── sidebar.tsx
│
├── applications/               # ★ Sub-feature with its own full structure
│   ├── index.ts                # Barrel for applications sub-feature
│   ├── types.ts
│   ├── actions/
│   ├── components/
│   ├── services/
│   └── utils/
│
└── dashboard/                  # ★ Another sub-feature
    ├── index.ts
    ├── actions/
    ├── components/
    └── services/
```

---

## 2. Barrel Exports (index.ts)

Every feature module MUST have an `index.ts` that serves as its **public API**. External code should ONLY import from the barrel — never reach into internal files.

### Pattern

```ts
// src/features/auth/index.ts
import { LoginForm } from "./components/loginForm";
import { SignupForm } from "./components/signupForm";
import { SignInwithGoogle } from "./components/signInwithGoogle";
import LogoutButton from "./components/logout";

export { LoginForm, SignupForm, SignInwithGoogle, LogoutButton };
```

### Rules

- ✅ `import { Dashboard } from "@/features/admin"` — import from barrel
- ❌ `import { Dashboard } from "@/features/admin/dashboard/components/dashboard"` — reaching into internals
- One `index.ts` per feature and per sub-feature
- Only export what needs to be consumed outside the feature

---

## 3. App Router Pages — Keep Them Thin

Route files in `src/app/` must be **thin wrappers**. They import from features and render — nothing else.

### Pattern

```tsx
// src/app/admin/dashboard/page.tsx
import { Dashboard } from "@/features/admin";

export default async function AdminDashboardPage() {
  return <Dashboard />;
}
```

### Rules

- ❌ NO business logic in page files
- ❌ NO direct Supabase calls in page files (delegate to features)
- ❌ NO inline component definitions in page files
- ✅ Import from feature barrel → render → done
- ✅ Layouts can import shared UI (`@/components/ui/`) and feature layouts

---

## 4. Server Actions

All server-side mutations live in `src/features/<feature>/actions/`. One action per file.

### Pattern

```ts
// src/features/auth/actions/login_actions.ts
"use server";

import { createClient } from "@/lib/supabase/server";

async function signInWithEmail({
  email,
  password,
}: {
  email: string;
  password: string;
}) {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { data: null, error: error.message };
  }
  return { data, error: null };
}

export { signInWithEmail };
```

### Rules

- Every action file starts with `'use server'`
- Use `createClient` from `@/lib/supabase/server` for authenticated operations
- Use `adminAuthClient` from `@/lib/supabase/adminClient` for admin-level operations
- Validate inputs on the server using Zod schemas from the feature's `schemas.ts`
- Return `{ data, error }` objects — do NOT throw raw errors to the client
- Export the function at the bottom of the file: `export { functionName }`

---

## 5. Validation Schemas

Each feature defines its own Zod schemas in `schemas.ts`. These are used for both client-side form validation and server-side action validation.

### Pattern

```ts
// src/features/auth/schemas.ts
import * as z from "zod";

export const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address." }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters." }),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
```

### Rules

- Co-locate schemas with their feature
- Export the inferred TypeScript type alongside the schema
- Use the same schema in the component (client validation) and in the action (server validation)

---

## 6. Feature-Scoped Types

Types that are specific to a single feature go in that feature's `types.ts`. Types shared across multiple features go in `src/types/`.

### Pattern

```ts
// src/features/admin/applications/types.ts  — feature-scoped
export type VerificationStatus =
  | "PENDING"
  | "APPROVED"
  | "REJECTED"
  | "NOT_REQUIRED";
export type FarmerProfile = {
  /* ... */
};

// src/types/userTypes.ts  — shared across features
export type { role, OnboardingProfileData };
```

### Rules

- ✅ Feature-specific types → `src/features/<feature>/types.ts`
- ✅ Cross-feature shared types → `src/types/<typeName>.ts`
- ❌ Do NOT put feature-specific types in `src/types/`

---

## 7. Services

Client-side data fetching and logic live in `src/features/<feature>/services/`. Use `@/lib/supabase/client` (browser client) in services, NOT the server client.

### Pattern

```ts
// src/features/auth/services/logout.ts
import { createClient } from "@/lib/supabase/client";

const handleLogout = async () => {
  const supabase = createClient();
  const { error } = await supabase.auth.signOut();
  if (error) {
    console.error(error.message);
    return false;
  }
  return true;
};

export { handleLogout };
```

### Rules

- Services use the **browser Supabase client** (`@/lib/supabase/client`)
- Actions use the **server Supabase client** (`@/lib/supabase/server`)
- Never mix them up

---

## 8. Shared UI Components

Reusable UI primitives live in `src/components/ui/` (managed by shadcn/ui). App-level layout components live in `src/components/`.

### Directory Split

```
src/components/
├── app-sidebar.tsx         # App-level layout components
├── nav-main.tsx
├── nav-user.tsx
├── team-switcher.tsx
│
└── ui/                     # ★ shadcn/ui primitives — do NOT put feature code here
    ├── button.tsx
    ├── dialog.tsx
    └── ...
```

### Rules

- ❌ Never put feature-specific components in `src/components/`
- ✅ Feature components go in `src/features/<feature>/components/`
- ✅ `src/components/ui/` is ONLY for generic, reusable UI primitives (shadcn)
- ✅ `src/components/` root is for app-shell components (sidebar, nav, header)

---

## 9. Supabase Client Usage

```
src/lib/supabase/
├── client.ts       → Browser-side client     → use in services, client components
├── server.ts       → Server-side client       → use in server actions, server components
├── adminClient.ts  → Service-role admin client → use in admin-only actions
└── proxy.ts        → Proxy utilities
```

### Rules

- **Client components / services** → `import { createClient } from '@/lib/supabase/client'`
- **Server actions / server components** → `import { createClient } from '@/lib/supabase/server'`
- **Admin operations** (updating user metadata, etc.) → `import { adminAuthClient } from '@/lib/supabase/adminClient'`

---

## 10. Naming Conventions

| Item                | Convention                        | Example                                     |
| ------------------- | --------------------------------- | ------------------------------------------- |
| Feature directories | `kebab-case`                      | `src/features/admin/`                       |
| Component files     | `camelCase.tsx`                   | `loginForm.tsx`                             |
| Action files        | `camelCase.ts` or `snake_case.ts` | `login_actions.ts`, `completeOnboarding.ts` |
| Schema files        | `schemas.ts`                      | Always named `schemas.ts`                   |
| Type files          | `types.ts`                        | Always named `types.ts`                     |
| Barrel files        | `index.ts`                        | Always named `index.ts`                     |
| Server actions      | `camelCase` functions             | `signInWithEmail()`                         |
| React components    | `PascalCase` exports              | `export { LoginForm }`                      |

---

## 11. Import Alias

Always use the `@/` path alias. Never use relative paths that escape the current feature.

```ts
// ✅ Correct
import { createClient } from "@/lib/supabase/server";
import { Dashboard } from "@/features/admin";
import { Button } from "@/components/ui/button";

// ❌ Wrong — relative path escaping to a different top-level directory
import { createClient } from "../../../lib/supabase/server";
```

Within a feature, relative imports are fine:

```ts
// ✅ OK — relative within the same feature
import { loginSchema } from "../schemas";
```

---

## 12. Adding a New Feature — Checklist

When you need to create a new feature, follow this exact checklist:

1. **Create the directory**: `src/features/<feature-name>/`
2. **Create `index.ts`**: Empty barrel export file
3. **Create `schemas.ts`**: Zod schemas for input validation (if applicable)
4. **Create `types.ts`**: TypeScript types scoped to this feature (if applicable)
5. **Create `actions/`**: Server actions directory with `'use server'` files
6. **Create `components/`**: React components consumed by route pages
7. **Create `services/`**: Client-side data fetching and logic (if needed)
8. **Wire up barrel**: Export all public components/actions from `index.ts`
9. **Create route**: Add thin page in `src/app/` that imports from the barrel
10. **Add loading.tsx**: Skeleton loading state for the route (if applicable)

---

## Quick Reference — What Goes Where

| You need to...                   | Put it in...                                                    |
| -------------------------------- | --------------------------------------------------------------- |
| Add a new page/route             | `src/app/<route>/page.tsx` (thin, imports from feature)         |
| Add business logic               | `src/features/<feature>/actions/` or `services/`                |
| Add a UI component for a feature | `src/features/<feature>/components/`                            |
| Add a reusable UI primitive      | `src/components/ui/` (via shadcn)                               |
| Add form validation              | `src/features/<feature>/schemas.ts`                             |
| Add feature-specific types       | `src/features/<feature>/types.ts`                               |
| Add shared/cross-feature types   | `src/types/`                                                    |
| Add utility functions            | `src/lib/` (shared) or `src/features/<feature>/utils/` (scoped) |
| Add a React hook                 | `src/hooks/` (shared) or inside the feature                     |
| Add a Supabase migration         | `supabase/migrations/`                                          |
| Add static assets                | `public/`                                                       |
