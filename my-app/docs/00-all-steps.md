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

08 — Effects & data fetching
 - What: Learn `useEffect` and fetch remote data (or mock it). Understand loading and error states.
 - Files: see `docs/08-0-effects-fetching.md` and `docs/08-1-why-useeffect-in-react.md` for details.
 
09 — Routing (React Router)
 - What: Add routing to the app, multiple pages (Home, Todos, About).
 - Files: `src/App.tsx`, `src/pages/*`
 - Docs: `docs/09-routing.md`

10 — Forms (controlled & uncontrolled)
- What: Learn controlled vs uncontrolled forms in React, basic validation, and submit handling.
- Actions:
  - Add `src/components/FormDemo.tsx` demonstrating controlled inputs, basic validation, and a submit handler.
  - Add `docs/10-forms.md` describing best practices and a small unit test for the form submit.

11 — useRef patterns
- What: Learn `useRef` for DOM refs, mutable instance-like values, and avoiding stale closures.
- Actions:
  - Add `src/components/RefDemo.tsx` with examples (focus an input, keep a mutable counter, clear timers on unmount).
  - Add `docs/11-useref.md` explaining pitfalls and examples.

12 — Custom hooks
- What: Build small reusable hooks to encapsulate behavior and enable reuse.
- Actions:
  - Implement `src/hooks/useLocalStorage.ts` (state synchronized with localStorage).
  - Implement `src/hooks/useFetch.ts` (fetch abstraction with AbortController and loading/error states).
  - Add `docs/12-custom-hooks.md` and tests for the hooks.

13 — Sharing state between components
- What: Demonstrate patterns to share state: prop-drilling, lifting state up, and Context API.
- Actions:
  - Add `src/context/TodoContext.tsx` and `src/pages/TodosWithContext.tsx` showing add/toggle via context.
  - Add `docs/13-state-sharing.md` comparing approaches and trade-offs.

14 — React compilation & tooling (JSX compiler)
- What: Explain how JSX is transformed, the role of the compiler (Babel, SWC, TypeScript), and how Vite handles dev vs production builds.
- Actions:
  - Add `docs/14-react-compiler.md` covering JSX transforms, recommended Vite/TS settings, and links to resources.

15 — Polishing and deployment
- What: CI, linting, performance optimizations, and deploy to Vercel/Netlify.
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
