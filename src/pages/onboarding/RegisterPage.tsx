import { useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, GraduationCap, ShieldCheck } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Link, useNavigate } from 'react-router-dom'

interface RegisterForm {
  fullName: string
  email: string
  password: string
}

export function RegisterPage() {
  const navigate = useNavigate()

  const [form, setForm] = useState<RegisterForm>({
    fullName: '',
    email: '',
    password: '',
  })

  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [errors, setErrors] = useState<Partial<RegisterForm>>({})
  const [message, setMessage] = useState('')

  function handleChange(field: keyof RegisterForm, value: string) {
    setForm(previous => ({
      ...previous,
      [field]: value,
    }))

    setErrors(previous => ({
      ...previous,
      [field]: undefined,
    }))

    setMessage('')
  }

  function handleGoogleSignUp() {
    setMessage('Google sign-up will be enabled when Supabase is connected.')
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const newErrors: Partial<RegisterForm> = {}

    if (!form.fullName.trim()) {
      newErrors.fullName = 'Please enter your full name.'
    }

    if (!form.email.trim()) {
      newErrors.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address.'
    }

    if (form.password.length < 8) {
      newErrors.password = 'Password must contain at least 8 characters.'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      return
    }

    if (!acceptedTerms) {
      setMessage('Please accept the terms and conditions to continue.')
      return
    }

    // To be connected to Supabase for actual registration. For now, we navigate to the Verify Email page.
    navigate('/verify-email', {
      state: {
        email: form.email,
      },
    })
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
          className='flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-brand cursor-pointer'
        >
          <ArrowLeft size={16} />
          Back home
        </div>
      </header>

      <section className='mx-auto grid max-w-7xl items-center gap-12 px-6 py-10 lg:grid-cols-2 lg:px-12 lg:py-16'>
        {/* Introduction */}
        <div className='hidden max-w-lg lg:block'>
          <div className='mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/5 text-brand'>
            <GraduationCap size={30} />
          </div>

          <h1 className='text-4xl font-bold leading-tight tracking-tight text-text-primary xl:text-5xl'>
            Your student journey starts here.
          </h1>

          <p className='mt-5 text-base leading-7 text-text-secondary'>
            Create your CampusFlow account and bring your academic life,
            communities, and student experiences into one space.
          </p>

          <div className='mt-9 space-y-5'>
            <Benefit
              title='One place for your academic life'
              description='Keep your learning activities organised.'
            />
            <Benefit
              title='A community that understands you'
              description='Connect with students who share your interests.'
            />
            <Benefit
              title='Your journey, your space'
              description='Make your university experience more meaningful.'
            />
          </div>
        </div>

        {/* Registration form */}
        <div className='mx-auto w-full max-w-md'>
          <div className='rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8'>
            <div className='mb-7'>
              <p className='text-sm font-semibold text-brand-secondary'>
                GET STARTED
              </p>

              <h2 className='mt-2 text-2xl font-bold text-text-primary'>
                Create your account
              </h2>

              <p className='mt-2 text-sm leading-6 text-text-secondary'>
                Join CampusFlow and make your student journey count.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className='space-y-5'>
              <Input
                id='fullName'
                name='fullName'
                label='Full name'
                placeholder='Enter your full name'
                autoComplete='name'
                value={form.fullName}
                onChange={event => handleChange('fullName', event.target.value)}
                error={errors.fullName}
                required
              />

              <Input
                id='email'
                name='email'
                label='Email address'
                type='email'
                placeholder='you@example.com'
                autoComplete='email'
                value={form.email}
                onChange={event => handleChange('email', event.target.value)}
                error={errors.email}
                required
              />

              <Input
                id='password'
                name='password'
                label='Password'
                type='password'
                placeholder='Create a password'
                autoComplete='new-password'
                value={form.password}
                onChange={event => handleChange('password', event.target.value)}
                error={errors.password}
                helperText='Use at least 8 characters.'
                required
              />

              <label className='flex cursor-pointer items-start gap-2.5'>
                <input
                  type='checkbox'
                  checked={acceptedTerms}
                  onChange={event => {
                    setAcceptedTerms(event.target.checked)
                    setMessage('')
                  }}
                  className='mt-0.5 h-4 w-4 cursor-pointer accent-brand'
                />

                <span className='text-sm leading-5 text-text-secondary'>
                  I agree to the{' '}
                  <a
                    href='#'
                    className='font-medium text-brand hover:underline'
                  >
                    Terms of Service
                  </a>{' '}
                  and{' '}
                  <a
                    href='#'
                    className='font-medium text-brand hover:underline'
                  >
                    Privacy Policy
                  </a>
                  .
                </span>
              </label>

              {message && (
                <p
                  role='status'
                  className='rounded-lg border border-brand/10 bg-brand/5 p-3 text-sm text-brand'
                >
                  {message}
                </p>
              )}

              <Button type='submit' size='lg' className='w-full'>
                Create account
                <ArrowRight size={18} />
              </Button>
            </form>

            <div className='my-6 flex items-center gap-3'>
              <div className='h-px flex-1 bg-border' />
              <span className='text-xs text-text-secondary'>OR</span>
              <div className='h-px flex-1 bg-border' />
            </div>

            <Button
              type='button'
              variant='outline'
              size='lg'
              className='w-full'
              onClick={handleGoogleSignUp}
            >
              <span className='flex h-5 w-5 items-center justify-center rounded-full border border-border text-sm font-bold text-brand'>
                G
              </span>
              Continue with Google
            </Button>

            <div className='flex items-center justify-center gap-2 text-xs text-text-secondary mt-2'>
              <ShieldCheck size={15} className='text-brand-secondary' />
              Your information is handled with care.
            </div>

            <p className='mt-7 text-center text-sm text-text-secondary'>
              Already have an account?{' '}
              <Link
                to='/login'
                className='font-semibold text-brand hover:underline'
              >
                Sign in
              </Link>
            </p>
          </div>

          <p className='mt-5 text-center text-xs text-text-secondary'>
            By joining CampusFlow, you're taking a step towards a more connected
            student experience.
          </p>
        </div>
      </section>
    </main>
  )
}

function Benefit({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div className='flex gap-3'>
      <div className='flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-brand-secondary'>
        <ArrowRight size={17} />
      </div>

      <div>
        <h3 className='text-sm font-semibold text-text-primary'>{title}</h3>
        <p className='mt-1 text-sm text-text-secondary'>{description}</p>
      </div>
    </div>
  )
}
