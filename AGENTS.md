# Project Context

This is a SvelteKit portfolio website using Svelte 5, Tailwind CSS v4, and shadcn-svelte. It's designed as a learning project for developers wanting to understand modern web development with these technologies.

## Tech Stack

- **Framework**: SvelteKit 2.x with Svelte 5 (latest)
- **Styling**: Tailwind CSS v4 with `@tailwindcss/vite` plugin
- **UI Components**: shadcn-svelte (slate base color)
- **Testing**: Vitest (unit) + Playwright (e2e)
- **Runtime**: Bun (but npm/pnpm work too)
- **Deployment**: Vercel adapter included

## Key Conventions

### Svelte 5 Runes

This project uses Svelte 5's rune system:

- `$props()` - Component props (see `src/lib/ui/button/button.svelte:44-55`)
- `$bindable()` - Two-way binding
- `{@render children?.()}` - Snippet rendering for slots
- `$state()` - Reactive state (not heavily used yet)

### Tailwind CSS v4

Uses the new CSS-first configuration:

- No `tailwind.config.js` - all config in CSS (`src/routes/layout.css`)
- Theme variables defined with `@theme inline`
- Dark mode via `.dark` class on html element

### shadcn-svelte Components

Components follow a specific pattern:

- `tv()` from tailwind-variants for variant handling
- Component folder structure: `src/lib/ui/[component]/`
- Props use TypeScript interfaces with `WithElementRef` utility

### File Organization

- `src/routes/` - SvelteKit routes (file-system based routing)
- `src/lib/` - Shared code (utils, components, hooks)
- `src/lib/ui/` - shadcn-svelte components
- `e2e/` - Playwright e2e tests
- `src/test/` - Vitest unit tests

## Testing Strategy

**Use Vitest (unit tests) for:**

- Pure utility functions (`src/lib/utils.ts`)
- Page metadata and configuration
- Any logic that doesn't require DOM rendering

**Use Playwright (e2e tests) for:**

- Page navigation and routing
- Component rendering in browser
- User interactions and flows

## Important Notes

This is a learning project. When helping users:

- Ask questions to guide discovery rather than giving direct answers
- Point to existing patterns in the codebase
- Reference documentation (Svelte docs, Tailwind docs) instead of explaining everything
- Let users write code themselves - review and suggest improvements, don't generate full solutions upfront
- Encourage exploring the shadcn-svelte registry for component examples

## Commands

```bash
# Development
npm run dev          # Start dev server
bun run dev          # Same with bun

# Testing
npm run test:run     # Unit tests (vitest)
npm run test:ui      # Unit tests with UI
npm run test:e2e     # E2E tests (playwright)
npm run test:e2e:ui  # E2E tests with UI

# Building
npm run build         # Production build
npm run preview      # Preview production build

# Code quality
npm run check        # TypeScript check
npm run lint          # Lint + format check
npm run format        # Format code
```

## Adding New Features

**New page:** Create folder in `src/routes/` with `+page.svelte`

**New shadcn component:** Run `npx shadcn-svelte add [component-name]`

**New route page data:** Add `+page.ts` with `load()` function returning metadata
