import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, GraduationCap, ShieldCheck } from 'lucide-react'

import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'

export function LoginPage() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<{
    email?: string
    password?: string
  }>({})
  const [message, setMessage] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const newErrors: typeof errors = {}

    if (!email.trim()) {
      newErrors.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address.'
    }

    if (!password) {
      newErrors.password = 'Please enter your password.'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) return

    setMessage('Your details are valid. Login authentication comes next.')
  }

  function handleGoogleSignIn() {
    setMessage('Google sign-in will be enabled when we connect Supabase.')
  }

  return (
    <main className='min-h-screen bg-background'>
      <header className='mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-12'>
        <Link to='/' className='flex items-center gap-2.5'>
          <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white'>
            <GraduationCap size={22} />
          </div>
          <span className='text-xl font-bold tracking-tight text-brand'>
            CampusFlow
          </span>
        </Link>

        <div
          onClick={() =>
            window.history.length > 0 ? navigate(-1) : navigate('/')
          }
          className='text-sm font-medium text-text-secondary transition-colors hover:text-brand cursor-pointer'
        >
          Back home
        </div>
      </header>

      <section className='mx-auto flex max-w-7xl justify-center px-6 py-10 lg:py-16'>
        <div className='w-full max-w-md'>
          <div className='rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8'>
            <div className='mb-7'>
              <p className='text-sm font-semibold text-brand-secondary'>
                WELCOME BACK
              </p>

              <h1 className='mt-2 text-2xl font-bold text-text-primary'>
                Sign in to CampusFlow
              </h1>

              <p className='mt-2 text-sm leading-6 text-text-secondary'>
                Pick up where you left off. Your student journey is waiting.
              </p>
            </div>

            <Button
              type='button'
              variant='outline'
              size='lg'
              className='w-full'
              onClick={handleGoogleSignIn}
            >
              <span className='flex h-5 w-5 items-center justify-center rounded-full border border-border text-sm font-bold text-brand'>
                G
              </span>
              Continue with Google
            </Button>

            <div className='my-6 flex items-center gap-3'>
              <div className='h-px flex-1 bg-border' />
              <span className='text-xs text-text-secondary'>
                OR CONTINUE WITH EMAIL
              </span>
              <div className='h-px flex-1 bg-border' />
            </div>

            <form onSubmit={handleSubmit} noValidate className='space-y-5'>
              <Input
                id='login-email'
                name='email'
                label='Email address'
                type='email'
                placeholder='you@example.com'
                autoComplete='email'
                value={email}
                onChange={event => {
                  setEmail(event.target.value)
                  setErrors(previous => ({
                    ...previous,
                    email: undefined,
                  }))
                  setMessage('')
                }}
                error={errors.email}
                required
              />

              <div className='space-y-2'>
                <Input
                  id='login-password'
                  name='password'
                  label='Password'
                  type='password'
                  placeholder='Enter your password'
                  autoComplete='current-password'
                  value={password}
                  onChange={event => {
                    setPassword(event.target.value)
                    setErrors(previous => ({
                      ...previous,
                      password: undefined,
                    }))
                    setMessage('')
                  }}
                  error={errors.password}
                  required
                />

                <div className='flex justify-end'>
                  <button
                    type='button'
                    onClick={() =>
                      setMessage(
                        'Password recovery will be added with authentication.'
                      )
                    }
                    className='cursor-pointer text-sm font-medium text-brand hover:underline'
                  >
                    Forgot password?
                  </button>
                </div>
              </div>

              {message && (
                <p
                  role='status'
                  className='rounded-lg border border-brand/10 bg-brand/5 p-3 text-sm text-brand'
                >
                  {message}
                </p>
              )}

              <Button type='submit' size='lg' className='w-full'>
                Sign in
                <ArrowRight size={18} />
              </Button>
            </form>

            <div className='mt-6 flex items-center justify-center gap-2 text-xs text-text-secondary'>
              <ShieldCheck size={15} className='text-brand-secondary' />
              Your account stays protected.
            </div>

            <p className='mt-7 text-center text-sm text-text-secondary'>
              Don't have an account?{' '}
              <Link
                to='/register'
                className='font-semibold text-brand hover:underline'
              >
                Create account
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
