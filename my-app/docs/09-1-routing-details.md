# 09.1 — Routing details

This file expands the routing overview with concrete path mapping, testing notes, and useful patterns.

Path mapping (what component is rendered where):

- `/` → `src/pages/Home.tsx` (landing page)
- `/todos` → `src/pages/TodosPage.tsx` (renders `TodoList` and `RemoteTodos`)
- `/about` → `src/pages/About.tsx`

Navigation:

- Links are rendered in the app header using `Link` from `react-router-dom`.
- Use `NavLink` if you need active-link styling.

Testing routes:

- Render the routes in tests using `MemoryRouter`:

```tsx
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from '../src/App'

test('renders todos page', () => {
  render(
    <MemoryRouter initialEntries={["/todos"]}>
      <App />
    </MemoryRouter>
  )
  expect(screen.getByText(/Interactive todos/i)).toBeInTheDocument()
})
```

Advanced patterns / suggestions:

- Nested routes: useful when a page has sub-pages; define `Route` children in v6.
- Code splitting: use `React.lazy` + `Suspense` to lazy-load large route components.
- Data loading: consider React Router loaders or a data-fetching library (TanStack Query) for complex needs.

If you'd like, I can add example tests or convert `TodosPage` to lazy-loaded routes next.
