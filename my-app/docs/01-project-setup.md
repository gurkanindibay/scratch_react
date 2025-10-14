# 01 — Project setup

Commands run to create the project:

```bash
npm create vite@latest step-by-step-react -- --template react-ts
cd step-by-step-react
npm install
npm run dev
```

What this does:
- Scaffolds a Vite React + TypeScript app.
- Installs dependencies.
- Starts the dev server (HMR enabled).

Files to inspect:
- `index.html`
- `src/main.tsx`
- `src/App.tsx`

Next: open the app in the browser at http://localhost:5173/ and verify the starter app is visible.