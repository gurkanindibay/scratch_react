# 04 — Conditional Rendering

We added examples in `src/App.tsx` showing how to render content conditionally based on state:

- `{count > 5 && <p>You've clicked more than 5 times!</p>}`
- `{count === 10 && <p>🎉 Congratulations! You've reached 10 clicks!</p>}`

Concepts:
- Short-circuit rendering with `&&`.
- Equality checks and exact-match conditions in render logic.