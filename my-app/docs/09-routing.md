# 09 — Routing (React Router)

This step introduces client-side routing with React Router v6. The project uses a small set of pages and a dedicated router implementation that demonstrates lazy-loading, active navigation, and a NotFound page.

Files relevant to routing
- `src/router/AppRouter.tsx` — the app's router and header navigation (uses `BrowserRouter`, `NavLink`, and `Suspense`)
- `src/router/routes.tsx` — centralized route definitions and `navRoutes` used to render the header navigation
- `src/pages/*.tsx` — per-page components (Home, TodosPage, About, Tests, NotFound)

Current route map (from `src/router/routes.tsx`)

- `/` → `src/pages/Home.tsx` (label: Home)
- `/todos` → `src/pages/TodosPage.tsx` (label: Todos)
- `/about` → `src/pages/About.tsx` (label: About)
- `/tests` → `src/pages/TestsPage.tsx` (label: Tests)
- `*` → `src/pages/NotFound.tsx` (label: NotFound)

Navigation
- The header is generated from `navRoutes` (an array of { path, label }).
- `NavLink` is used to render links so the active route receives styling. In this repo the active link is bold, underlined, and colored.

Code-splitting
- Route components are lazy-loaded with `React.lazy` and wrapped with `Suspense` in `AppRouter` so large pages are loaded on demand.

Testing routes
- Use `MemoryRouter` to render routes in unit tests. Example pattern used in this repo's tests:

```tsx
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import routes from '../src/router/routes'

render(
	<MemoryRouter initialEntries={["/todos"]}>
		<Routes>
			{routes.map(r => (
				<Route key={r.path} path={r.path} element={r.element} />
			))}
		</Routes>
	</MemoryRouter>
)

expect(screen.getByRole('heading', { level: 2, name: /todos/i })).toBeInTheDocument()
```

Notes and suggestions
- Prefer `NavLink` when you need active-link styling (it receives an `isActive` prop you can use to toggle styles or classes).
- The NotFound route uses a splat (`*`) and renders a semantic H1 heading (`404 — Not Found`). In tests, use an unmatched path (for example `/this-path-does-not-exist`) as the initial entry so the router resolves the catch-all.
- For complex data loading consider React Router loaders or a data-fetching library like TanStack Query.

Quick commands

```bash
# install react-router-dom (if not installed)
npm install react-router-dom

# start dev server
npm run dev
```

If you'd like, I can add a small example showing nested routes or update the docs to demonstrate how to test a lazy-loaded route specifically.

Testing lazy-loaded routes (example)

When your route components are lazy-loaded with `React.lazy`, tests should wrap the route rendering in a `Suspense` fallback so the test waits for the lazy module to load. Here's a compact pattern you can use in tests:

```tsx
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { Suspense } from 'react'
import routes from '../src/router/routes'

test('renders lazy-loaded Todos route', async () => {
	render(
		<MemoryRouter initialEntries={["/todos"]}>
			<Suspense fallback={<div>loading</div>}>
				<Routes>
					{routes.map(r => (
						<Route key={r.path} path={r.path} element={r.element} />
					))}
				</Routes>
			</Suspense>
		</MemoryRouter>
	)

	// wait for the lazy component to render its heading
	expect(await screen.findByRole('heading', { level: 2, name: /todos/i })).toBeInTheDocument()
})
```

Notes:
- Using `findBy*` queries is convenient because they wait for the DOM to update after the lazy component loads.
- If your lazy modules perform data fetching on mount, stub network calls (e.g., `global.fetch`) in the test to keep things deterministic.


