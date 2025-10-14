interface TodoItem {
  id: number
  text: string
  completed: boolean
}

function TodoList() {
  const todos: TodoItem[] = [
    { id: 1, text: 'Learn React basics', completed: true },
    { id: 2, text: 'Build a component', completed: true },
    { id: 3, text: 'Use state and props', completed: false },
    { id: 4, text: 'Render lists', completed: false },
  ]

  return (
    <div className="todo-list">
      <h3>My Learning Progress</h3>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id} style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
            {todo.text}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TodoList
