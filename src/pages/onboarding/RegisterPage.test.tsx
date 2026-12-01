import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { RegisterPage } from './RegisterPage'

function renderRegisterPage() {
  return render(
    <MemoryRouter>
      <RegisterPage />
    </MemoryRouter>
  )
}

describe('RegisterPage', () => {
  it('renders the registration form', () => {
    renderRegisterPage()

    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/^password/i)).toBeInTheDocument()
  })

  it('allows the user to enter registration details', async () => {
    const user = userEvent.setup()
    renderRegisterPage()

    await user.type(screen.getByLabelText(/full name/i), 'Abdulwaris')
    await user.type(screen.getByLabelText(/email/i), 'student@example.com')
    await user.type(screen.getByLabelText(/^password/i), 'CampusFlow123')

    expect(screen.getByLabelText(/full name/i)).toHaveValue('Abdulwaris')
    expect(screen.getByLabelText(/email/i)).toHaveValue('student@example.com')
    expect(screen.getByLabelText(/^password/i)).toHaveValue('CampusFlow123')
  })

  it('shows validation errors when submitted empty', async () => {
    const user = userEvent.setup()
    renderRegisterPage()

    const submitButton = screen.getByRole('button', {
      name: /create account|sign up|register/i,
    })

    await user.click(submitButton)

    expect(screen.getByLabelText(/full name/i)).toBeInvalid()
    expect(screen.getByLabelText(/email/i)).toBeInvalid()
    expect(screen.getByLabelText(/^password/i)).toBeInvalid()
  })

  it('allows the user to toggle password visibility', async () => {
    const user = userEvent.setup()
    renderRegisterPage()

    const passwordInput = screen.getByLabelText(/^password/i)

    expect(passwordInput).toHaveAttribute('type', 'password')

    await user.click(screen.getByRole('button', { name: /show password/i }))

    expect(passwordInput).toHaveAttribute('type', 'text')
  })

  it('requires terms acceptance', async () => {
    const user = userEvent.setup()
    renderRegisterPage()

    const termsCheckbox = screen.getByRole('checkbox')

    expect(termsCheckbox).not.toBeChecked()

    await user.click(termsCheckbox)

    expect(termsCheckbox).toBeChecked()
  })

  it('contains a link to the login page', () => {
    renderRegisterPage()

    expect(
      screen.getByRole('link', { name: /sign in|log in/i })
    ).toBeInTheDocument()
  })
})
