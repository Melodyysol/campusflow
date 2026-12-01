import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Input } from './Input'

describe('Input', () => {
  it('renders with its label', () => {
    render(<Input label='Email address' name='email' />)

    expect(screen.getByLabelText('Email address')).toBeInTheDocument()
  })

  it('accepts and displays user input', async () => {
    const user = userEvent.setup()

    render(<Input label='Email address' name='email' />)

    const input = screen.getByLabelText('Email address')

    await user.type(input, 'test@example.com')

    expect(input).toHaveValue('test@example.com')
  })

  it('displays helper text', () => {
    render(<Input label='Username' helperText='Choose a unique username' />)

    expect(screen.getByText('Choose a unique username')).toBeInTheDocument()
  })

  it('displays an error message', () => {
    render(<Input label='Email' error='Please enter a valid email' />)

    expect(screen.getByText('Please enter a valid email')).toBeInTheDocument()
  })

  it('renders as a password input', () => {
    render(<Input label='Password' type='password' />)

    expect(screen.getByLabelText('Password')).toHaveAttribute(
      'type',
      'password'
    )
  })

  it('supports disabled state', () => {
    render(<Input label='Email' disabled />)

    expect(screen.getByLabelText('Email')).toBeDisabled()
  })
})
