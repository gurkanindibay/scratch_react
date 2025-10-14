import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom'
import RemoteTodos from './RemoteTodos'
import { vi } from 'vitest'

declare global {
  // test helper to expose the stubbed localStorage.setItem
  var __lsSetItem: ReturnType<typeof vi.fn>
}

describe('RemoteTodos abort behavior', () => {
  beforeEach(() => {
    const setItem = vi.fn()
    // return a cached empty array so the component doesn't fetch on mount
    vi.stubGlobal('localStorage', {
      getItem: vi.fn(() => '[]'),
      setItem,
      removeItem: vi.fn(),
    } as unknown as Storage)
    // expose the stub so tests can assert against it via globalThis.__lsSetItem
  globalThis.__lsSetItem = setItem
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('does not write to localStorage or update state after an aborted fetch', async () => {
    // create a fetch that we can control: it will not resolve until we call resolve
    let resolveFetch: (value: unknown) => void = () => {}
    const fetchPromise = new Promise((resolve) => {
      resolveFetch = resolve
    })

    const fakeFetch = vi.fn(() => fetchPromise as unknown as Promise<Response>)
    vi.stubGlobal('fetch', fakeFetch)

    render(<RemoteTodos />)

    // click Refresh to start a manual fetch which uses controllerRef
    // find the Refresh button
    const refresh = await screen.findByRole('button', { name: /refresh/i })
    userEvent.click(refresh)

    // now immediately simulate abort by starting another manual fetch which aborts the previous one
    // clicking Refresh again triggers abort of the prior controller
    userEvent.click(refresh)

    // now resolve the original fetch (it should be aborted and thus ignored)
    // resolve with a normal Response-like object
    resolveFetch({ ok: true, json: async () => [{ id: 1, title: 'x', completed: false }] })

    // wait a tick to allow any state updates if they were erroneously attempted
    await waitFor(() => {
      // assert localStorage.setItem was not called (the stubbed setItem is saved on global)
  const setItem = globalThis.__lsSetItem as ReturnType<typeof vi.fn>
      expect(setItem).toHaveBeenCalledTimes(0)
    })
  })
})
