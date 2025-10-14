import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import routes from './routes'
import { vi, beforeEach, afterEach, describe, it, expect } from 'vitest'

beforeEach(() => {
  // mock fetch to avoid network requests from RemoteTodos
  vi.stubGlobal('fetch', vi.fn(() =>
    Promise.resolve({ ok: true, json: async () => [] }) as unknown as Promise<Response>
  ))
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('routes', () => {
  routes.forEach((r) => {
    it(`renders ${r.label} at ${r.path}`, async () => {
      render(
        <MemoryRouter initialEntries={[r.path]}>
          <Routes>
            {routes.map((rt) => (
              <Route key={rt.path} path={rt.path} element={rt.element} />
            ))}
          </Routes>
        </MemoryRouter>
      )

      // find an H2 heading matching the route label to avoid ambiguous matches
      const re = new RegExp(r.label, 'i')
      const el = await screen.findByText((content, element) => {
        return element?.tagName === 'H2' && re.test(content)
      })
      expect(el).toBeInTheDocument()
    })
  })
})
