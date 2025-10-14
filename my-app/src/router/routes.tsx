import Home from '../pages/Home'
import TodosPage from '../pages/TodosPage'
import About from '../pages/About'
import TestsPage from '../pages/TestsPage'

export const routes = [
  { path: '/', label: 'Home', element: <Home /> },
  { path: '/todos', label: 'Todos', element: <TodosPage /> },
  { path: '/about', label: 'About', element: <About /> },
  { path: '/tests', label: 'Tests', element: <TestsPage /> },
]

export default routes
