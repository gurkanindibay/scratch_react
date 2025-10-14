# 06 — Interactive Todos

What this step does:
- Convert the static todo list into interactive stateful todos.
- Add features: add todo, toggle completion, remove todo.

Files changed:
- `src/components/TodoList.tsx` — now uses `useState` and provides UI controls for adding, toggling and removing todos.

Commands I ran:

```bash
# no additional dependencies required for this step
# edits made to src/components/TodoList.tsx
```

How it works:
- Todos are stored in a local `useState<TodoItem[]>` array.
- `addTodo()` appends a new item with a unique id.
- `toggleTodo(id)` toggles the `completed` flag.
- `removeTodo(id)` filters the item out.

Try it:
- Start the dev server and open the app in your browser.
- Use the input to add a todo, toggle the checkbox to mark complete, and click Remove to delete an item.

Next: write tests for interactive behavior (use `@testing-library/user-event`) or lift the state up to `App.tsx` if you want to share todos across components.