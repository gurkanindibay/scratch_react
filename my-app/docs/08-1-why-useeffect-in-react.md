# Why `useEffect` Exists in React

## 🧠 1. React’s Core Idea: Pure Rendering

React components are **pure functions** of their props and state — meaning:
> given the same inputs, they should always produce the same UI.

That’s perfect for rendering, but real-world apps need to do more, like:
- Fetch data from APIs  
- Set up event listeners  
- Update the document title  
- Subscribe/unsubscribe to services  
- Log analytics, etc.

These are **side effects** — they affect the outside world.

---

## ⚙️ 2. `useEffect` = Side Effect Manager

`useEffect` handles side effects safely and predictably. It tells React:
> “After you render this component, please run this code.”

### Example

import { useEffect, useState } from "react";

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(`/api/users/${userId}`, { signal: controller.signal })
      .then(res => res.json())
      .then(setUser)
      .catch(err => {
        if (err.name !== 'AbortError') {
          console.error('Fetch failed:', err);
        }
      });

    return () => controller.abort();
  }, [userId]);

  return <div>{user ? user.name : "Loading..."}</div>;
}

---

## 🧩 3. Why Not Just Call Functions in the Component?

If you do this:

```jsx
const data = fetch('/api');
```

inside the component body, React will run it **every render**, causing infinite loops or performance issues.

`useEffect` ensures side effects run **after render** and **only when needed**, based on dependencies.

---

## 🧹 4. Cleanup — Avoiding Memory Leaks

`useEffect` can return a cleanup function:

```jsx
useEffect(() => {
  const handleResize = () => console.log(window.innerWidth);
  window.addEventListener('resize', handleResize);

  return () => window.removeEventListener('resize', handleResize);
}, []);
```

This ensures event listeners or subscriptions are removed when the component unmounts.

---

## 🏛️ The Old Days: Class Components

Before Hooks, you had to use **class lifecycle methods** like this:

```jsx
class UserProfile extends React.Component {
  state = { user: null };

  componentDidMount() {
    this.fetchUser();
  }

  componentDidUpdate(prevProps) {
    if (prevProps.userId !== this.props.userId) {
      this.fetchUser();
    }
  }

  componentWillUnmount() {
    this.cancelRequest();
  }

  fetchUser() {
    fetch(`/api/users/${this.props.userId}`)
      .then(res => res.json())
      .then(user => this.setState({ user }));
  }

  cancelRequest() {
    console.log("Request cancelled");
  }

  render() {
    return <div>{this.state.user ? this.state.user.name : "Loading..."}</div>;
  }
}
```

---

## ⚙️ The New Way: Functional Components + `useEffect`

With Hooks, the same logic lives in one place:

```jsx
function UserProfile({ userId }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    let cancelled = false;

    fetch(`/api/users/${userId}`)
      .then(res => res.json())
      .then(data => {
        if (!cancelled) setUser(data);
      });

    return () => {
      cancelled = true;
    };
  }, [userId]);

  return <div>{user ? user.name : "Loading..."}</div>;
}
```

✅ Everything related to that “fetch user” effect is now **in one logical block**.

---

## 🧩 Mapping Between Class Methods and useEffect

| Class Lifecycle | Purpose | useEffect Equivalent |
|-----------------|----------|----------------------|
| `componentDidMount` | Run code after first render | `useEffect(..., [])` |
| `componentDidUpdate` | Run code after updates | `useEffect(..., [deps])` |
| `componentWillUnmount` | Cleanup before unmount | `return () => { ... }` inside `useEffect` |

---

## 📈 ASCII Diagram — React Render + useEffect Flow

```
┌────────────────────┐
│   React renders    │
│  (pure, no effects)│
└───────┬────────────┘
        │
        ▼
┌────────────────────┐
│ React commits DOM  │
│ (UI visible)       │
└───────┬────────────┘
        │
        ▼
┌────────────────────┐
│ useEffect runs     │
│ (fetch, subs, etc.)│
└───────┬────────────┘
        │
        ▼
┌────────────────────┐
│ State updates      │
│ setState / setUser │
└───────┬────────────┘
        │
        ▼
┌────────────────────┐
│ Component re-renders│
└────────────────────┘
        │
        ▼
┌────────────────────┐
│ Cleanup runs (if   │
│ deps changed or    │
│ component unmounted)│
└────────────────────┘
```

---

## 🧠 Summary

| Concept | Description |
|----------|--------------|
| **Why needed** | To handle side effects outside pure render logic |
| **When runs** | After render and DOM commit |
| **Replaces** | componentDidMount, componentDidUpdate, componentWillUnmount |
| **Cleanup** | Runs before next effect or when component unmounts |
| **Benefit** | Easier, unified logic and cleaner code organization |
