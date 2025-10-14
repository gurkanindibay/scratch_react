import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import { Suspense } from 'react'
import Welcome from '../components/Welcome'
import routes, { navRoutes } from './routes'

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
          {navRoutes.map((r, idx) => (
            <span key={r.path}>
              <NavLink
                to={r.path}
                style={({ isActive }) => ({
                  fontWeight: isActive ? 'bold' : 'normal',
                  textDecoration: isActive ? 'underline' : 'none',
                  color: isActive ? '#0b5fff' : undefined,
                })}
              >
                {r.label}
              </NavLink>
              {idx < navRoutes.length - 1 && ' | '}
            </span>
          ))}
        </nav>
      </header>

      <main>
        <Welcome name="React Learner" />

        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            {routes.map((r) => (
              <Route key={r.path} path={r.path} element={r.element} />
            ))}
          </Routes>
        </Suspense>
      </main>

      <footer>
        <p className="read-the-docs">Click on the Vite and React logos to learn more</p>
      </footer>
    </BrowserRouter>
  )
}
