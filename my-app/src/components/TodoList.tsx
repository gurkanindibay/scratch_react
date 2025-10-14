import { useState } from 'react'

interface TodoItem {
  id: number
  text: string
  completed: boolean
}

function TodoList() {
  const [todos, setTodos] = useState<TodoItem[]>([
    { id: 1, text: 'Learn React basics', completed: true },
    { id: 2, text: 'Build a component', completed: true },
    { id: 3, text: 'Use state and props', completed: false },
    { id: 4, text: 'Render lists', completed: false },
  ])

  const [newText, setNewText] = useState('')

  function toggleTodo(id: number) {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)))
  }

  function addTodo() {
    const text = newText.trim()
    if (!text) return
    const id = Math.max(0, ...todos.map((t) => t.id)) + 1
    setTodos((prev) => [...prev, { id, text, completed: false }])
    setNewText('')
  }

  function removeTodo(id: number) {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <div className="todo-list">
      <h3>My Learning Progress</h3>

      <div style={{ marginBottom: '0.5rem' }}>
        <input
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTodo()}
          placeholder="Add a todo"
          aria-label="New todo"
        />
        <button onClick={addTodo} style={{ marginLeft: '0.5rem' }}>
          Add
        </button>
      </div>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <label style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                style={{ marginRight: '0.5rem' }}
              />
              {todo.text}
            </label>
            <button onClick={() => removeTodo(todo.id)} style={{ marginLeft: '0.75rem' }}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TodoList
