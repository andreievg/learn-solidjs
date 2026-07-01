# Learn SolidJS

An interactive, hands-on **SolidJS** tutorial — taught largely *by contrast with React* — covering reactivity fundamentals through advanced data tables and virtualization. Every concept has a written explanation, a **live editable example**, and the example's real source code (syntax-highlighted, pulled straight from the file so it can never drift).

## 🔗 Live site

**→ [andreievg.github.io/learn-solidjs](https://andreievg.github.io/learn-solidjs/)**

## What's inside

Single-page tutorial (with a sticky table of contents):

1. **Signals** — `createSignal`, why state is a getter, the "runs once" model
2. **Derived state & `createMemo`** — derived functions vs. cached memos
3. **Effects** — `createEffect`, `onMount`, `onCleanup`
4. **Control flow** — `<Show>`, `<For>` vs. `<Index>`, type narrowing
5. **Components & props** — the "never destructure props" rule, `splitProps`/`mergeProps`
6. **Stores** — `createStore`, fine-grained updates, path setters
7. **Conditional tracking** — per-run dependency tracking (the dynamic-dependency gotcha)
8. **Routing** — a dedicated `/routing` walkthrough on a real browser URL
9. **Async data & GraphQL** — `createResource` + `<Suspense>`, plus a `/data` demo with mutations & cross-component refetch
10. **TanStack Table** — sorting, filtering, pagination, grouping/aggregation, column visibility/pinning/resizing, row selection & expansion
11. **Virtualization** — `@tanstack/solid-virtual` rendering only visible rows

Every **gotcha** is a runnable, buggy-vs-fixed example rather than just prose.

### Note on the "GraphQL"

There's no backend. A real [`graphql-request`](https://github.com/jasonkuhrt/graffle) client makes genuine GraphQL queries against a **mock server that runs in the browser** ([MSW](https://mswjs.io/) intercepts `fetch` and executes against an in-memory schema). So the queries, variables, and mutations are real; the network is not.

## Tech stack

- [SolidJS](https://www.solidjs.com/) + TypeScript, built with [Vite](https://vitejs.dev/)
- [`@solidjs/router`](https://github.com/solidjs/solid-router) — routing
- [`graphql`](https://graphql.org/) + [`graphql-request`](https://github.com/jasonkuhrt/graffle) + [MSW](https://mswjs.io/) — in-browser mock GraphQL
- [`@tanstack/solid-table`](https://tanstack.com/table) + [`@tanstack/solid-virtual`](https://tanstack.com/virtual)
- [Shiki](https://shiki.style/) — syntax highlighting of the live example sources

## Getting started

Requires Node 18+ (developed on Node 24).

```bash
git clone https://github.com/andreievg/learn-solidjs.git
cd learn-solidjs
npm install
npm run dev
```

Then open **<http://localhost:3000/>**. Edit any file under `src/examples/` (or `src/routing-demo/`) and the page hot-reloads.

## Project layout

```text
src/
├── App.tsx                 the single-page tutorial (sections + TOC)
├── Example.tsx             wrapper: live demo + file path + ?raw source snippet
├── CodeBlock.tsx           standalone syntax-highlighted snippet
├── ComparisonTable.tsx     reusable comparison tables
├── highlighter.ts          shared Shiki instance
├── examples/               one isolated component per concept/gotcha
│   └── tables/             TanStack Table + Virtual examples
├── routing-demo/           the /routing and /data demo pages
└── graphql/                mock schema, MSW handler, graphql-request client
```

## Available scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server at <http://localhost:3000/> |
| `npm run build` | Production build into `dist/` |
| `npm run serve` | Preview the production build locally |
| `npm run deploy` | Build and publish `dist/` to GitHub Pages (see below) |

## Deploying to GitHub Pages

The site is published from the **`gh-pages`** branch and served from a project subpath, so the build is configured with `base: "/learn-solidjs/"` in production (see [`vite.config.ts`](vite.config.ts)); the router and the mock GraphQL endpoint pick up the same base automatically.

To publish (or re-publish) the current state:

```bash
npm run deploy
```

This runs `predeploy` (builds and copies `index.html` → `404.html` for SPA fallback on sub-routes), then pushes `dist/` to the `gh-pages` branch via the [`gh-pages`](https://github.com/tschaub/gh-pages) package.

**One-time GitHub setup:** in the repository's **Settings → Pages**, set *Source* to **Deploy from a branch**, branch **`gh-pages`**, folder **`/ (root)`**. The first `npm run deploy` creates the branch.

## License

MIT
