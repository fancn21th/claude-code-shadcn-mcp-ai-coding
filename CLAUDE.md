# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start Vite dev server
- `npm run build` — typecheck (`tsc -b`) then build with Vite
- `npm run typecheck` — run TypeScript type checking only (`tsc --noEmit`)
- `npm run lint` — run ESLint
- `npm run format` — format all TS/TSX files with Prettier
- `npx shadcn@latest add <component>` — add a shadcn/ui component to `src/components/ui/`

No test framework is configured yet.

## Architecture

React 19 + TypeScript SPA built with Vite. Uses Tailwind CSS v4 (CSS-first config in `src/index.css`, no `tailwind.config.js`) and shadcn/ui components (radix-nova style, client-side only — no RSC).

**Entry flow:** `index.html` → `src/main.tsx` → `ThemeProvider` → `App`

**Key directories:**

- `src/components/ui/` — shadcn/ui components (added via CLI)
- `src/components/` — app-level components (e.g., `theme-provider.tsx`)
- `src/lib/utils.ts` — `cn()` utility (clsx + tailwind-merge)

## Code Conventions

- **Path alias:** use `@/` for imports from `src/` (configured in both tsconfig and vite)
- **No semicolons**, double quotes, trailing commas (es5), print width 80
- **Styling:** use `cn()` from `@/lib/utils` for merging Tailwind classes; use `cva` from `class-variance-authority` for component variants
- **Strict TypeScript:** `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch` are all enabled
- **ESLint:** flat config format (ESLint 9) with typescript-eslint, react-hooks, and react-refresh plugins
