# 00 — All Steps (Overview)

This file lists every step in the learning path for this Vite + React + TypeScript project. Each step is numbered starting at 00 and includes a short description and the key commands or files to edit.

00 — Project setup
- What: Scaffold a Vite React + TypeScript project and install dependencies.
- Commands:
```bash
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
```
- Files to inspect: `index.html`, `src/main.tsx`, `package.json`

01 — Entry point and App component
- What: Understand `src/main.tsx` and `src/App.tsx`, mounting the app and the starter counter.
- Files: `src/main.tsx`, `src/App.tsx`

02 — Components and Props
- What: Create small, typed components and use props.
- Actions:
  - Add `src/components/Welcome.tsx` (props: name)
  - Import and use in `src/App.tsx`

03 — Conditional Rendering
- What: Render UI conditionally using state and logical operators.
- Example: show messages when the counter exceeds a threshold.
- Files: `src/App.tsx`

04 — Rendering Lists
- What: Render arrays with `map()` and unique `key` props.
- Actions:
  - Create `src/components/TodoList.tsx` with a typed `TodoItem` interface.
  - Render a static list of todos.

05 — Add brief tests (Vitest) and types
- What: Add unit tests for components using Vitest and React Testing Library.
- Commands:
```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
# run tests
npm test
```
- Files added in this repo: `vitest.config.ts`, `src/components/TodoList.test.tsx`

06 — Make the todo list interactive (state)
- What: Convert the static todos into stateful data (add, toggle, remove).
- Actions:
  - Use `useState` to hold `TodoItem[]` in `App.tsx` or in `TodoList`.
  - Add handlers for toggling and adding todos.
- Quick commands (dev)
```bash
npm run dev -- --port 5174
```

07 — Test interactive behavior
- What: Add tests covering toggling and adding todos (user-event).
- Files: `src/components/TodoList.test.tsx` (expand with user-event)

08 — Effects & data fetching
- What: Learn `useEffect` and fetch remote data (or mock it). Understand loading and error states.
- Files: new `src/hooks/useFetch.ts` or expand `App.tsx`.

09 — Routing (React Router)
- What: Add routing to the app, multiple pages (Home, Todos, About).
- Commands:
```bash
npm install react-router-dom
```
- Files: `src/App.tsx`, `src/pages/*`

10 — Next topics / polishing
- What: Context API, lifting state, performance optimizations, deployment (Vercel/Netlify), CI and linting.
- Commands for deployment (example Vercel):
```bash
npm run build
# then deploy the `dist/` folder per your hosting provider
```

---

If you want, I can:
- Re-order these steps.
- Expand any step into its own `docs/0X-...md` file (we already have several modular docs).
- Implement any of the remaining steps now (interactive todos, routing, effects, tests expansion).

Tell me which step to implement next or if you want the files renamed to use two-digit prefixes (we can also rename existing docs to `01-...`, `02-...` etc.).
