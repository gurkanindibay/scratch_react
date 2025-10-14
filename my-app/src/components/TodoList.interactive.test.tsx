import { render, screen, within } from '@testing-library/react'
import '@testing-library/jest-dom'
import userEvent from '@testing-library/user-event'
import TodoList from './TodoList'

describe('TodoList interactive', () => {
  it('can add, toggle, and remove a todo', async () => {
    const user = userEvent.setup()
    render(<TodoList />)

    // add
    const input = screen.getByLabelText('New todo')
    await user.type(input, 'New interactive todo')
    await user.click(screen.getByText('Add'))
    expect(screen.getByText('New interactive todo')).toBeInTheDocument()

    // toggle
    const checkbox = screen.getByLabelText('New interactive todo')
    await user.click(checkbox)
    // after toggle, text should still be present
    const label = screen.getByText('New interactive todo')
    expect(label).toBeInTheDocument()

    // remove
    const li = label.closest('li')
    if (!li) throw new Error('list item not found')
    const removeButton = within(li).getByText('Remove')
    await user.click(removeButton)
    expect(screen.queryByText('New interactive todo')).not.toBeInTheDocument()
  })
})
