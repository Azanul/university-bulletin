Project Type: TanStack Start TypeScript web application with custom SSR setup

Key Entry Points:
- src/start.ts - Application startup (createStart instance)
- src/server.ts - Custom server for SSR with error handling
- vite.config.ts - Configures src/server.ts as TanStack Start's entry point
- router.tsx - TanStack router setup

Monorepo Structure (src/ is app source):
/src/
  lib/          # TypeScript utilities
  hooks/        # React hooks
  data/         # Data fetching
  components/   # Component library (tsx)
  ui/           # Tailwind components (shadcn/ui)
  routes/       # Route files

Critical Commands:
npm run dev              # Development server
npm run build:dev        # Build for development
npm run build            # Production build
npm run preview          # Preview build
npm run lint             # ESLint
npm run format           # Prettier

Special Configs:
- @lovable.dev/vite-tanstack-config - Auto-built TanStack config (don't edit)
- Custom server in vite.config.ts (server: { entry: "server" })
- Built route file: routeTree.gen.ts
- Components.json (shadcn/ui config)

Build Workflow:
eslint .                 # First
prettier --write .       # Then
vite build               # Then run

SSR Quirks:
- Custom error handling middleware chain
- SSR error normalization in server.ts (Cloudflare h3 quirks)
- Generated route tree
- Supabase auth attached via middleware

Dependencies:
- Radix UI (accessible components)
- Tailwind CSS 4 + @tailwindcss/vite
- Supabase JS
- TanStack Query, Router, Start
- React Hook Form + Zod

Ignored Build Artifacts:
- .nitro, .output, .vinxi, .tanstack/**
- Generated route tree should not be manually edited