# Svelte Portfolio

A personal portfolio website built with SvelteKit, Svelte 5, Tailwind CSS v4, and shadcn-svelte.

## Prerequisites

- [Bun](https://bun.sh/) or Node.js (v20+)
- A code editor (VS Code recommended)

## Quick Start

```bash
# Install dependencies
npm ci

# Start development server
npm run dev
```

Open http://localhost:5173 to view the site.

## Localization

The SPA uses Paraglide with English and Thai message catalogs in `messages/`. Locale resolution uses saved local storage, browser language preferences, then English. The header language switch preserves the current URL and reloads the page so content and metadata update together.

Paraglide generates `src/lib/paraglide/` during `npm ci` and Vite builds. Generated files are ignored; edit `messages/en.json`, `messages/th.json`, and `src/lib/project-content.ts` instead. To regenerate them after changing messages, run:

```cmd
npm run i18n:compile
```

## Project Structure

```
src/
├── lib/
│   ├── assets/          # Static assets (favicon, images)
│   ├── ui/              # shadcn-svelte components
│   │   └── button/      # Example: button component
│   ├── metadata.ts      # Page metadata (titles, descriptions)
│   └── utils.ts         # Utility functions (cn() for class merging)
├── routes/
│   ├── +layout.svelte   # Root layout (wraps all pages)
│   ├── +layout.ts       # Layout data (page titles)
│   ├── +page.svelte     # Home page
│   ├── about/           # About page
│   ├── projects/        # Projects/portfolio page
│   └── contact/        # Contact page
└── test/               # Unit tests (vitest)
e2e/                    # End-to-end tests (playwright)
```

## Adding New Pages

1. Create a new folder in `src/routes/`
2. Add `+page.svelte` with your content
3. Add `+page.ts` with metadata:

```typescript
export const load = () => {
	return {
		title: 'Page Name | My Portfolio'
	};
};
```

The page will automatically be accessible at `/folder-name`.

## Adding UI Components

This project uses shadcn-svelte for UI components. To add a new component:

```bash
npx shadcn-svelte add [component-name]
```

For example:

```bash
npx shadcn-svelte add card
npx shadcn-svelte add input
npx shadcn-svelte add navbar
```

Components are installed to `src/lib/ui/`.

## Using the Button Component

The project includes a pre-configured button component:

```svelte
<script>
	import { Button } from '$lib/ui/button';
</script>

<Button>Click me</Button>
<Button variant="outline">Outline</Button>
<Button variant="destructive">Delete</Button>
<Button size="sm">Small</Button>
```

See `src/lib/ui/button/button.svelte` for all available variants and sizes.

## Styling with Tailwind CSS

This project uses Tailwind CSS v4 with CSS-first configuration. Theme variables are defined in `src/routes/layout.css`.

To use Tailwind classes:

```svelte
<div class="bg-primary p-4 text-white">Hello World</div>
```

## Testing

### Unit Tests (Vitest)

Run unit tests for logic and utilities:

```bash
npm run test:run
```

Test files live in `src/test/` with `.test.ts` extension.

### End-to-End Tests (Playwright)

Run e2e tests for page interactions:

```bash
npx playwright install chromium
npm run test:e2e
```

Test files live in `e2e/` with `.spec.ts` extension.
Playwright starts its own dev server on port 5174. It does not reuse a running server.

### Run All Tests

```bash
npm run test:run && npm run test:e2e
```

## Building for Production

```bash
npm run build
```

This creates a production build optimized for Vercel deployment.

Run the browser suite against the built site from Windows CMD:

```cmd
set "PLAYWRIGHT_PREVIEW=1"
npm run test:e2e
set "PLAYWRIGHT_PREVIEW="
```

This starts a separate preview on port 4174.

## Deployment

This project includes the Vercel adapter. To deploy:

1. Push your code to GitHub
2. Import the project in Vercel
3. Vercel will automatically detect the SvelteKit app

Or use the Vercel CLI:

```bash
npm i -g vercel
vercel
```

## Learning Resources

- [Svelte 5 Docs](https://svelte.dev/docs/svelte) - Learn about runes, components, and reactivity
- [SvelteKit Docs](https://svelte.dev/docs/kit) - Routing, data loading, SSR
- [Tailwind CSS v4 Docs](https://tailwindcss.com/docs/upgrade-guide) - CSS-first configuration
- [shadcn-svelte](https://www.shadcn-svelte.com/) - Component library documentation

## VS Code Setup

The project includes VS Code configurations:

- `.vscode/launch.json` - Debug configurations (F5 to run dev server)
- `.vscode/settings.json` - Editor settings

## Scripts

| Command            | Description              |
| ------------------ | ------------------------ |
| `npm run dev`      | Start development server |
| `npm run build`    | Build for production     |
| `npm run preview`  | Preview production build |
| `npm run check`    | TypeScript check         |
| `npm run lint`     | Lint and format check    |
| `npm run format`   | Format code              |
| `npm run test:run` | Run unit tests           |
| `npm run test:e2e` | Run e2e tests            |
