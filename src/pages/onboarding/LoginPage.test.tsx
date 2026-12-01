import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { LoginPage } from './LoginPage'

function renderLoginPage() {
  return render(
    <MemoryRouter>
      <LoginPage />
    </MemoryRouter>
  )
}

describe('LoginPage', () => {
  it('renders the login form', () => {
    renderLoginPage()

    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/^password/i)).toBeInTheDocument()
  })

  it('allows the user to enter login details', async () => {
    const user = userEvent.setup()
    renderLoginPage()

    await user.type(screen.getByLabelText(/email/i), 'student@example.com')

    await user.type(screen.getByLabelText(/^password/i), 'CampusFlow123')

    expect(screen.getByLabelText(/email/i)).toHaveValue('student@example.com')
    expect(screen.getByLabelText(/^password/i)).toHaveValue('CampusFlow123')
  })

  it('shows validation errors when submitted empty', async () => {
    const user = userEvent.setup()
    renderLoginPage()

    await user.click(
      screen.getByRole('button', { name: /sign in|log in|login/i })
    )

    expect(screen.getByLabelText(/email/i)).toBeInvalid()
    expect(screen.getByLabelText(/^password/i)).toBeInvalid()
  })

  it('allows the user to toggle password visibility', async () => {
    const user = userEvent.setup()
    renderLoginPage()

    const passwordInput = screen.getByLabelText(/^password/i)

    expect(passwordInput).toHaveAttribute('type', 'password')

    await user.click(screen.getByRole('button', { name: /show password/i }))

    expect(passwordInput).toHaveAttribute('type', 'text')
  })

  it('contains a link to the registration page', () => {
    renderLoginPage()

    expect(
      screen.getByRole('link', { name: /sign up|create account/i })
    ).toBeInTheDocument()
  })

  it('displays the forgot password option', () => {
    renderLoginPage()

    expect(screen.getByText(/forgot password/i)).toBeInTheDocument()
  })
})
