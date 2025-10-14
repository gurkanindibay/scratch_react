import { useEffect, useRef, useState } from "react";

interface RemoteTodo {
  id: number;
  title: string;
  completed: boolean;
}

function RemoteTodos() {
  const [todos, setTodos] = useState<RemoteTodo[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const storageKey = "remote-todos-v1";

  // ref holding the current controller for manual fetches
  const controllerRef = useRef<AbortController | null>(null);

  // Why useEffect here?
  // - Rendering must stay pure and fast: you should not start async work (like network
  //   requests) directly during render or call setState synchronously while rendering.
  // - `useEffect` runs after the component has rendered (after paint). It's the
  //   correct place to start side effects like `fetch` and to install cleanup logic.
  // - The effect's cleanup is where we abort in-flight requests to avoid updating
  //   state after unmount (or when a newer request supersedes an older one).
  //
  // In short: we kick off the network request in the effect, then when the
  // promise resolves we call `setTodos`. That keeps render pure and lets React
  // manage the update lifecycle safely.
  //
  // Inline lifecycle diagram:
  //
  //  render() (pure)  ---> commit DOM ---> useEffect() runs (after paint)
  //        |                                         |
  //        |                                         +-- start fetch
  //        |                                         |
  //        +-----------------------------------------+ (later)
  //                                                  |
  //                                           effect cleanup (abort on unmount)
  //
  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;
    // keep controller in ref so manual fetches can cancel previous requests
    controllerRef.current = controller;

    const cached = localStorage.getItem(storageKey);
    if (cached) {
      try {
        setTodos(JSON.parse(cached));
        // If there's cached data we don't fetch immediately; still return a cleanup that aborts if needed
        return () => controller.abort();
      } catch {
        // invalid cache, fall through to fetch
      }
    }

    // start fetching with the controller's signal
    fetchTodos(signal);

    return () => {
      controller.abort();
      // clear ref on unmount
      controllerRef.current = null;
    };
  }, []);

  async function fetchTodos(signal?: AbortSignal) {
    // if already aborted, do nothing
    if (signal?.aborted) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=5",
        { signal }
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as RemoteTodo[];
      // if aborted while waiting, do not continue
      if (signal?.aborted) return;
      setTodos(data);
      try {
        if (!signal?.aborted)
          localStorage.setItem(storageKey, JSON.stringify(data));
      } catch {
        // ignore storage errors
      }
    } catch (err) {
      // Ignore abort errors — they mean the request was cancelled
      const isAbort =
        err &&
        typeof err === "object" &&
        "name" in err &&
        (err as Error).name === "AbortError";
      if (isAbort) return;
      const msg = err instanceof Error ? err.message : String(err);
      if (!signal?.aborted) setError(msg);
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }

  if (loading) return <div>Loading remote todos...</div>;
  // helper to start a manual fetch: abort previous controller, create a new one, and call fetchTodos with its signal
  function startManualFetch() {
    // abort previous manual request if running
    if (controllerRef.current) controllerRef.current.abort();
    const c = new AbortController();
    controllerRef.current = c;
    fetchTodos(c.signal);
  }

  if (error)
    return (
      <div>
        <p>Error fetching todos: {error}</p>
        <button onClick={() => startManualFetch()}>Retry</button>
      </div>
    );

  return (
    <div className="remote-todos">
      <h3>Remote Todos (demo)</h3>
      <button
        onClick={() => startManualFetch()}
        style={{ marginBottom: "0.5rem" }}
      >
        Refresh
      </button>
      {!todos && <p>No todos yet</p>}
      {todos && (
        <ul>
          {todos.map((t) => (
            <li
              key={t.id}
              style={{ textDecoration: t.completed ? "line-through" : "none" }}
            >
              {t.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default RemoteTodos;
