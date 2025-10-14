import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Welcome from '../components/Welcome'
import routes from './routes'

export default function AppRouter() {
  return (
    <BrowserRouter>
      <header>
        <div>
          <a href="https://vite.dev" target="_blank">
            <img src="/vite.svg" className="logo" alt="Vite logo" />
          </a>
          <a href="https://react.dev" target="_blank">
            <img src="/src/assets/react.svg" className="logo react" alt="React logo" />
          </a>
        </div>
        <nav>
          {routes.map((r, idx) => (
            <span key={r.path}>
              <Link to={r.path}>{r.label}</Link>
              {idx < routes.length - 1 && ' | '}
            </span>
          ))}
        </nav>
      </header>

      <main>
        <Welcome name="React Learner" />

        <Routes>
          {routes.map((r) => (
            <Route key={r.path} path={r.path} element={r.element} />
          ))}
        </Routes>
      </main>

      <footer>
        <p className="read-the-docs">Click on the Vite and React logos to learn more</p>
      </footer>
    </BrowserRouter>
  )
}
