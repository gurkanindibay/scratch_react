import React from 'react'

const Home = React.lazy(() => import('../pages/Home'))
const TodosPage = React.lazy(() => import('../pages/TodosPage'))
const About = React.lazy(() => import('../pages/About'))
const TestsPage = React.lazy(() => import('../pages/TestsPage'))
const NotFound = React.lazy(() => import('../pages/NotFound'))

export const navRoutes = [
  { path: '/', label: 'Home' },
  { path: '/todos', label: 'Todos' },
  { path: '/about', label: 'About' },
  { path: '/tests', label: 'Tests' },
]

export const routes = [
  { path: '/', label: 'Home', element: <Home /> },
  { path: '/todos', label: 'Todos', element: <TodosPage /> },
  { path: '/about', label: 'About', element: <About /> },
  { path: '/tests', label: 'Tests', element: <TestsPage /> },
  { path: '*', label: 'NotFound', element: <NotFound /> },
]

export default routes
