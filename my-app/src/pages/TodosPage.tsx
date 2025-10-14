import TodoList from '../components/TodoList'
import RemoteTodos from '../components/RemoteTodos'

export default function TodosPage() {
  return (
    <div>
      <h2>Todos</h2>
      <p>Interactive todos (local) and a remote todos demo:</p>
      <TodoList />
      <RemoteTodos />
    </div>
  )
}
