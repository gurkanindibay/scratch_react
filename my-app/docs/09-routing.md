# 09 — Routing (React Router)

This step introduces client-side routing with React Router v6. We add multiple pages (Home, Todos, About) and a simple navigation.

Files added/updated:
- `src/pages/Home.tsx` — simple landing page
- `src/pages/TodosPage.tsx` — renders the interactive `TodoList` and `RemoteTodos` demo
- `src/pages/About.tsx` — short about page
- `src/App.tsx` — wired with `BrowserRouter`, `Routes`, `Route`, and `Link`

Why routing?
- Routing lets you split your UI into multiple navigable pages while staying a single-page app (SPA).
- Use `Link` to navigate without full page reloads and `Routes`/`Route` to map paths to components.

Quick commands

```bash
# install react-router-dom (if not installed)
npm install react-router-dom

# start dev server
npm run dev
```

How this repo uses routing
- Navigation links are in the app header (Home, Todos, About).
- `/` → Home
- `/todos` → Todos page containing the local and remote todos demos
- `/about` → About page

Testing notes
- You can render routes in tests using `MemoryRouter` from `react-router-dom` and assert that the correct content appears for given initial entries.

Notes
- For more advanced routing (nested routes, code-splitting, dynamic params), consult the React Router docs.
