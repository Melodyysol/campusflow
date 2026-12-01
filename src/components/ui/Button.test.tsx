import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button } from './Button'

describe('Button', () => {
  it('renders its text', () => {
    render(<Button>Get started</Button>)

    expect(
      screen.getByRole('button', { name: 'Get started' })
    ).toBeInTheDocument()
  })

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup()
    let clicked = false

    render(<Button onClick={() => (clicked = true)}>Click me</Button>)

    await user.click(screen.getByRole('button', { name: 'Click me' }))

    expect(clicked).toBe(true)
  })

  it('does not respond to clicks when disabled', async () => {
    const user = userEvent.setup()
    let clicked = false

    render(
      <Button disabled onClick={() => (clicked = true)}>
        Disabled button
      </Button>
    )

    await user.click(screen.getByRole('button', { name: 'Disabled button' }))

    expect(clicked).toBe(false)
  })

  it('shows loading state', () => {
    render(<Button isLoading>Saving</Button>)

    expect(screen.getByRole('button')).toBeDisabled()
  })

  it('supports custom button types', () => {
    render(<Button type='submit'>Submit</Button>)

    expect(screen.getByRole('button')).toHaveAttribute('type', 'submit')
  })
})
