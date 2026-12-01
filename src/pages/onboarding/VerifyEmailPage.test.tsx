import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { VerifyEmailPage } from './VerifyEmailPage'

function renderVerifyEmailPage(email = 'student@example.com') {
  return render(
    <MemoryRouter
      initialEntries={[
        {
          pathname: '/verify-email',
          state: { email },
        },
      ]}
    >
      <VerifyEmailPage />
    </MemoryRouter>
  )
}

describe('VerifyEmailPage', () => {
  it('renders the email verification screen', () => {
    renderVerifyEmailPage()

    expect(
      screen.getByRole('heading', { name: /check your email/i })
    ).toBeInTheDocument()

    expect(
      screen.getByRole('button', { name: /resend verification email/i })
    ).toBeInTheDocument()
  })

  it('displays the email passed through navigation state', () => {
    renderVerifyEmailPage('issa@example.com')

    expect(screen.getByText('issa@example.com')).toBeInTheDocument()
  })

  it('shows a message when resend is clicked', async () => {
    const user = userEvent.setup()
    renderVerifyEmailPage()

    await user.click(
      screen.getByRole('button', { name: /resend verification email/i })
    )

    expect(screen.getByRole('status')).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent(
      /supabase|authentication/i
    )
  })

  it('shows a message when the user clicks verified', async () => {
    const user = userEvent.setup()
    renderVerifyEmailPage()

    await user.click(
      screen.getByRole('button', { name: /i've verified my email/i })
    )

    expect(screen.getByRole('status')).toHaveTextContent(/supabase/i)
  })

  it('contains a link to change the email', () => {
    renderVerifyEmailPage()

    expect(screen.getByRole('link', { name: /change it/i })).toHaveAttribute(
      'href',
      '/register'
    )
  })

  it('shows a fallback when no email is provided', () => {
    renderVerifyEmailPage('')

    expect(screen.getByText('Your registration email')).toBeInTheDocument()
  })
})
