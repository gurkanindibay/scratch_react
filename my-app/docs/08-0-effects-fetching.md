# 08 — Effects & data fetching

This step demonstrates `useEffect` for fetching remote data and handling loading/error states. It also shows a simple cache in `localStorage`.

Files added:
- `src/components/RemoteTodos.tsx` — demo component that fetches from jsonplaceholder.typicode.com and caches results locally.
 - `docs/08-1-why-useeffect-in-react.md` — deeper explanation of `useEffect` (see link below).

How it works:
- On mount, the component checks `localStorage` for a cached copy. If present and valid, it uses that.
- Otherwise, it fetches a small list of todos from `https://jsonplaceholder.typicode.com/todos?_limit=5`.
- Shows `Loading` while fetching, an error message + Retry on failure, and the list when successful.

About `useEffect` (short primer):

- `useEffect` runs side-effects from functional components. It's commonly used for data fetching, subscriptions, and manually manipulating the DOM.
- The dependency array passed as the second argument controls when the effect runs:
	- `[]` — run once after mount (similar to componentDidMount)
	- `[dep]` — run after mount and whenever `dep` changes
	- no array — run after every render (rarely what you want)
- Effects can return a cleanup function which runs before the effect re-runs or when the component unmounts. Use this cleanup to cancel timers, subscriptions, or in-flight requests.

Cancellation & AbortController:

- For fetch-based effects, use `AbortController` to cancel in-flight requests when the component unmounts or when a newer request supersedes an older one. This avoids setting state after unmount and prevents race conditions between concurrent requests.
- In `RemoteTodos` we use an effect that creates an `AbortController` and passes its `signal` to `fetch`. The effect's cleanup calls `controller.abort()` so the request is cancelled on unmount.

Try it:
- Start the dev server and open the app. The Remote Todos section should appear (or show the cached items).
- Click Refresh to re-fetch.

Notes & follow-ups:
- For production use, consider enhancing cache invalidation logic (e.g., TTL expiration, manual invalidation API).
- Add tests by mocking `fetch` and `localStorage` to verify behavior.

Usage in this project (where to find and how it behaves)

- Component file: `src/components/RemoteTodos.tsx`.
- Where it's rendered: `src/App.tsx` (the component is imported and rendered below the `TodoList` so it shows on the main page).
- Local cache key: `remote-todos-v1` (stored in `localStorage`). To force a fresh fetch, either click the "Refresh" button in the UI or clear that key from the browser devtools Application → Local Storage.

Runtime behavior:
- On mount (the component uses `useEffect` with an empty dependency array) it:
	1. Looks for cached data in `localStorage` and, if valid, uses it immediately.
	2. Otherwise, it fetches a small set of todos from `https://jsonplaceholder.typicode.com/todos?_limit=5`.
- While fetching the component shows: `Loading remote todos...`.
- On fetch error the component shows an error message and a `Retry` button to attempt the fetch again.
- The `Refresh` button triggers a fresh fetch and updates the cache on success.

How `RemoteTodos` avoids race conditions (project usage):

- The component keeps a small `AbortController` reference (via `useRef`) for manual fetches like `Refresh` / `Retry`.
- When the user clicks `Refresh` (or `Retry`), the component aborts any previous controller (cancelling the previous request), creates a new `AbortController`, stores it in the ref, and passes the new `signal` into `fetch`. That ensures only the most recent request can update state or write the cache.
- The initial mount fetch also uses a controller; the component aborts that controller on unmount and clears the ref to avoid leaks.

Quick commands (dev/test/build)

```bash
# start dev server (optional explicit port)
npm run dev -- --port 5174

# build & test
npm run build
npx vitest --run
```

Testing notes
- The repo already contains tests for the todo components. To test `RemoteTodos` you can mock `fetch` and `localStorage` in a Vitest test and assert the loading, success and error paths. Example ideas:
	- Mock `fetch` to return an array and assert the list rendering and that the cache key is set.
	- Mock `fetch` to throw and assert the error message and that clicking `Retry` calls `fetch` again.

If you want, I can add example tests for `RemoteTodos` (mocking `fetch`/`localStorage`) as the next step.

Further reading:

- 09 — Why useEffect in React? — `docs/08-1-why-useeffect-in-react.md`

Lifecycle call hierarchy & guidance

- Render phase: the component function runs to produce JSX. This must remain pure and free of side-effects.
- Commit phase: React applies the DOM updates.
- Effect phase: `useEffect` callbacks run (after paint), in the order they appear in the component. Each effect runs its cleanup (if any) before re-running when dependencies change.
- Cleanup: returned cleanup functions run before effect re-runs and on unmount — use these to abort requests and remove subscriptions.

Small lifecycle diagram (visual):

```text
  ┌───────────────┐
  │ Render phase  │  // component function runs (pure)
  └──────┬────────┘
	  │
	  ▼
  ┌───────────────┐
  │ Commit phase  │  // React applies DOM updates
  └──────┬────────┘
	  │
	  ▼
  ┌─────────────────────────────────────┐
  │ Effect phase (useEffect callbacks)  │  // run after paint, in declaration order
  └──────┬──────────────────┬───────────┘
	  │                  │
	  ▼                  ▼
   effect A             effect B
    (setup)              (setup)

  // later, when deps change or on unmount:
  cleanup A runs -> cleanup B runs (then re-run setups or finish)
```

Multiple effects vs a single effect

- Use multiple `useEffect` hooks when side-effects are independent (different data sources, different triggers). Each effect gets its own dependency list and cleanup, which improves clarity and isolates failures.
- Use a single `useEffect` when closely related requests must be coordinated together (for example, `Promise.all` where both responses are needed before updating state). A single effect can use one shared `AbortController` to cancel all of them together.
- In `RemoteTodos`, the current pattern (one mount effect + a manual re-fetch function that uses a controller ref) is appropriate because the initial mount fetch and manual refresh are the same logical operation. If you add separate independent APIs to the same component later, prefer separate effects.
