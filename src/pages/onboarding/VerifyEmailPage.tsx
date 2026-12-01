import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Mail, ArrowLeft, RefreshCw } from 'lucide-react'
import { Button } from '../../components/ui/Button'

interface VerifyEmailLocationState {
  email?: string
}

export function VerifyEmailPage() {
  const location = useLocation()
  const state = location.state as VerifyEmailLocationState | null

  const email = state?.email || ''

  const [message, setMessage] = useState('')

  const handleResend = () => {
    setMessage(
      'Resend email functionality will be available once authentication is connected.'
    )
  }

  const handleVerified = () => {
    setMessage(
      'Email verification checking will be enabled when CampusFlow is connected to Supabase.'
    )
  }

  return (
    <main className='min-h-screen bg-background px-4 py-10 sm:px-6'>
      <div className='mx-auto flex min-h-[80vh] max-w-md flex-col justify-center'>
        <Link
          to='/register'
          className='mb-8 inline-flex w-fit items-center gap-2 text-sm text-text-secondary transition-colors hover:text-brand'
        >
          <ArrowLeft size={16} />
          Back to registration
        </Link>

        <div className='rounded-card border border-border bg-surface p-6 shadow-sm sm:p-8'>
          <div className='mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-brand/5 text-brand'>
            <Mail size={30} />
          </div>

          <h1 className='text-2xl font-bold tracking-tight text-text-primary'>
            Check your email
          </h1>

          <p className='mt-3 text-sm leading-6 text-text-secondary'>
            We've reached the next step of your CampusFlow registration. In the
            live app, a verification email will be sent to:
          </p>

          <div className='my-5 rounded-lg border border-border bg-background p-4 text-center'>
            <p className='break-all text-sm font-semibold text-text-primary'>
              {email || 'Your registration email'}
            </p>
          </div>

          <p className='text-sm leading-6 text-text-secondary'>
            Open the email and follow its verification link to confirm that you
            own this email address.
          </p>

          <div className='mt-6 space-y-3'>
            <Button type='button' className='w-full' onClick={handleVerified}>
              I've verified my email
            </Button>

            <Button
              type='button'
              variant='outline'
              className='w-full'
              onClick={handleResend}
            >
              <RefreshCw size={16} />
              Resend verification email
            </Button>
          </div>

          {message && (
            <div
              role='status'
              className='mt-4 rounded-lg bg-brand/5 p-3 text-sm leading-5 text-text-secondary'
            >
              {message}
            </div>
          )}

          <p className='mt-6 text-center text-sm text-text-secondary'>
            Wrong email address?{' '}
            <Link
              to='/register'
              className='font-medium text-brand hover:underline'
            >
              Change it
            </Link>
          </p>
        </div>

        <div className='mt-5 rounded-lg border border-border bg-surface p-4'>
          <p className='text-sm font-medium text-text-primary'>
            Email verification ≠ student verification
          </p>

          <p className='mt-1 text-xs leading-5 text-text-secondary'>
            Confirming your email only proves that you have access to that email
            address. Your university and academic details will be collected
            separately during onboarding.
          </p>
        </div>
      </div>
    </main>
  )
}
