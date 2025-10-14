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
      // MemoryRouter doesn't accept '*' as a location — use a real unmatched path
      // when testing the catch-all NotFound route so the router can pick it up.
      const entry = r.path === '*' ? '/this-path-does-not-exist' : r.path

      render(
        <MemoryRouter initialEntries={[entry]}>
          <Routes>
            {routes.map((rt) => (
              <Route key={rt.path} path={rt.path} element={rt.element} />
            ))}
          </Routes>
        </MemoryRouter>
      )

  // find an H2 heading matching the route label to avoid ambiguous matches
  // The NotFound route uses a label 'NotFound' but the page shows '404 — Not Found',
  // so normalize the expected text for that case.
  const expected = r.label === 'NotFound' ? 'Not Found' : r.label
  const re = new RegExp(expected, 'i')
      const el = await screen.findByText((content, element) => {
        // accept H2 or H1 headings; NotFound was changed from H2 to H1
        const isHeading = element?.tagName === 'H2' || element?.tagName === 'H1'
        return isHeading && re.test(content)
      })
      expect(el).toBeInTheDocument()
    })
  })
})
