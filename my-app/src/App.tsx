import { useState } from 'react'
import './App.css'
import AppRouter from './router/AppRouter'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <AppRouter />

      <div style={{ padding: '1rem' }}>
        <h1>Vite + React</h1>
        <div className="card">
          <button onClick={() => setCount((count) => count + 1)}>
            count is {count}
          </button>
          <p>
            Edit <code>src/App.tsx</code> and save to test HMR
          </p>
          {count > 5 && <p>You've clicked more than 5 times!</p>}
          {count === 10 && <p>🎉 Congratulations! You've reached 10 clicks!</p>}
        </div>
      </div>
    </>
  )
}

export default App
