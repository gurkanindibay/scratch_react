import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import TodoList from './TodoList'

describe('TodoList', () => {
  it('renders the todo items', () => {
    render(<TodoList />)
    expect(screen.getByText('My Learning Progress')).toBeInTheDocument()
    expect(screen.getByText('Learn React basics')).toBeInTheDocument()
    expect(screen.getByText('Render lists')).toBeInTheDocument()
  })
})
