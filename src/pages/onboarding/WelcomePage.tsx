import type { ReactNode } from 'react'
import { useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  GraduationCap,
  Users,
  Sparkles,
  FileText,
  Plus,
} from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Link } from 'react-router-dom'

export function WelcomePage() {
  const [message, setMessage] = useState('')

  return (
    <main className='min-h-screen bg-background'>
      {/* Navbar */}
      <header className='mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-12'>
        <Link to='/' className='flex items-center gap-2.5'>
          <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white'>
            <GraduationCap size={22} />
          </div>

          <span className='text-xl font-bold tracking-tight text-brand'>
            CampusFlow
          </span>
        </Link>

        <div className='flex items-center gap-3'>
          <span className='hidden text-sm text-text-secondary sm:block'>
            Already have an account?
          </span>

          <Link to='/login'>
            <Button
              variant='outline'
              size='sm'
              onClick={() => setMessage('Sign-in page is coming next.')}
            >
              Sign in
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className='mx-auto grid max-w-7xl items-center gap-14 px-6 py-12 lg:grid-cols-2 lg:px-12 lg:py-20'>
        {/* Left content */}
        <div className='max-w-xl'>
          <div className='mb-6 inline-flex items-center gap-2 rounded-full border border-brand/10 bg-brand/5 px-3 py-1.5 text-xs font-medium text-brand'>
            <Sparkles size={14} className='text-brand-secondary' />
            More than just a student platform
          </div>

          <h1 className='text-4xl font-bold leading-tight tracking-tight text-text-primary sm:text-5xl lg:text-6xl'>
            Your academic life.
            <span className='block text-brand-secondary'>Your stories.</span>
            <span className='block'>Your people.</span>
          </h1>

          <p className='mt-6 max-w-md text-base leading-7 text-text-secondary sm:text-lg'>
            Everything you need to navigate university, find your people, stay
            organised, and make your student journey count.
          </p>

          <div className='mt-8 flex flex-col gap-3 sm:flex-row'>
            <Button
              size='lg'
              onClick={() =>
                setMessage(
                  "Account creation is the next journey we're building."
                )
              }
            >
              Get started for free
              <ArrowRight size={18} />
            </Button>

            <Button
              size='lg'
              variant='outline'
              onClick={() => setMessage('Explore CampusFlow is coming soon.')}
            >
              Explore CampusFlow
            </Button>
          </div>

          <div className='mt-8 flex items-center gap-3 text-sm text-text-secondary'>
            <div className='flex -space-x-2'>
              <div className='flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-emerald-100 text-xs font-semibold text-emerald-700'>
                S
              </div>
              <div className='flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-amber-100 text-xs font-semibold text-amber-700'>
                A
              </div>
              <div className='flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-indigo-100 text-xs font-semibold text-indigo-700'>
                C
              </div>
            </div>
            <span>Built around the student experience</span>
          </div>

          {message && (
            <p
              role='status'
              className='mt-4 rounded-lg border border-brand/10 bg-brand/5 p-3 text-sm text-brand'
            >
              {message}
            </p>
          )}
        </div>

        {/* Right visual preview */}
        <div className='relative mx-auto w-full max-w-xl'>
          <div className='absolute -inset-8 rounded-[40px] bg-brand/5 blur-2xl' />

          <div className='relative rounded-3xl border border-border bg-white p-5 shadow-xl shadow-brand/5 sm:p-7'>
            {/* Preview header */}
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-xs font-medium text-text-secondary'>
                  YOUR CAMPUS
                </p>
                <h2 className='mt-1 text-xl font-bold text-text-primary'>
                  Student hub
                </h2>
              </div>

              <div className='flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-brand-secondary'>
                <GraduationCap size={20} />
              </div>
            </div>

            {/* Quick stats cards */}
            <div className='mt-6 grid grid-cols-2 gap-3'>
              <div className='rounded-2xl bg-brand p-4 text-white'>
                <BookOpen size={20} />
                <p className='mt-4 text-sm text-white/70'>Academic spaces</p>
                <p className='mt-1 text-lg font-semibold'>Learn together</p>
              </div>

              <div className='rounded-2xl bg-emerald-50 p-4 text-brand-secondary'>
                <Users size={20} />
                <p className='mt-4 text-sm opacity-70'>Student community</p>
                <p className='mt-1 text-lg font-semibold'>Find your people</p>
              </div>
            </div>

            {/* Upcoming task preview */}
            <div className='mt-5 rounded-2xl border border-border p-4'>
              <div className='flex items-center justify-between'>
                <div className='flex items-center gap-2'>
                  <CalendarDays size={18} className='text-brand' />
                  <span className='text-sm font-semibold text-text-primary'>
                    Your planner
                  </span>
                </div>

                <span className='text-xs text-text-secondary'>
                  Stay on track
                </span>
              </div>

              <div className='mt-4 space-y-3'>
                <div className='flex items-center gap-3 rounded-xl bg-background p-3'>
                  <div className='flex h-9 w-9 items-center justify-center rounded-lg bg-amber-100 text-amber-700'>
                    <FileText size={17} />
                  </div>

                  <div className='min-w-0 flex-1'>
                    <p className='text-sm font-medium text-text-primary'>
                      Assignment deadlines
                    </p>
                    <p className='text-xs text-text-secondary'>
                      Keep your work organised
                    </p>
                  </div>
                </div>

                <div className='flex items-center gap-3 rounded-xl bg-background p-3'>
                  <div className='flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700'>
                    <Users size={17} />
                  </div>

                  <div className='min-w-0 flex-1'>
                    <p className='text-sm font-medium text-text-primary'>
                      Study groups
                    </p>
                    <p className='text-xs text-text-secondary'>
                      Learn with other students
                    </p>
                  </div>

                  <Plus size={16} className='text-text-secondary' />
                </div>
              </div>
            </div>

            {/* Bottom message */}
            <div className='mt-5 flex items-center gap-3 rounded-xl bg-amber-50 p-3.5'>
              <Sparkles size={18} className='shrink-0 text-amber-600' />
              <p className='text-xs leading-5 text-amber-900'>
                Your university journey deserves a space of its own.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom features */}
      <section className='mx-auto grid max-w-7xl gap-4 px-6 pb-16 sm:grid-cols-3 lg:px-12'>
        <Feature
          icon={<BookOpen size={20} />}
          title='Stay organised'
          description='Keep track of your academic life in one place.'
        />

        <Feature
          icon={<Users size={20} />}
          title='Find your people'
          description='Connect, collaborate, and study together.'
        />

        <Feature
          icon={<Sparkles size={20} />}
          title='Make it yours'
          description='Build a student experience that feels like you.'
        />
      </section>
    </main>
  )
}

function Feature({
  icon,
  title,
  description,
}: {
  icon: ReactNode
  title: string
  description: string
}) {
  return (
    <div className='rounded-2xl border border-border bg-white p-5'>
      <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-brand/5 text-brand'>
        {icon}
      </div>

      <h3 className='mt-4 font-semibold text-text-primary'>{title}</h3>

      <p className='mt-2 text-sm leading-6 text-text-secondary'>
        {description}
      </p>
    </div>
  )
}
