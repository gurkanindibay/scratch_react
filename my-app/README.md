# React + TypeScript + Vite — Learning Guide (index)

This repository is a small step-by-step guide to learn React with TypeScript using Vite. The full, detailed steps are split into modular docs under the `docs/` folder so the README stays concise.

Docs (read in order):

- [01 — Project setup](./docs/01-project-setup.md)
- [02 — Entry point and App component](./docs/02-entry-and-app.md)
- [03 — Components and Props](./docs/03-components.md)
- [04 — Conditional Rendering](./docs/04-conditional-rendering.md)
- [06 — Interactive Todos](./docs/06-interactive-todos.md)
- [07 — Session summary & next steps](./docs/07-summary.md)
 - [08 — Effects & data fetching](./docs/08-0-effects-fetching.md)

- [00 — All Steps (overview)](./docs/00-all-steps.md)

Quick commands run in this session (copy-paste):

```bash
# scaffold project
npm create vite@latest step-by-step-react -- --template react-ts
cd step-by-step-react
npm install

# start dev server
npm run dev
```

Files added in this session:

- `src/components/Welcome.tsx` — small typed component (hello message)
- `src/components/TodoList.tsx` — typed static todo list example
- `docs/*.md` — modular docs for each learning step

Next steps: open `./docs/01-project-setup.md` and continue step-by-step. When you're ready, tell me "Go ahead" and I'll implement the next actionable step (make the todo list interactive).
