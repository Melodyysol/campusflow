import { useLocation } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  BookHeart,
  Users,
  GraduationCap,
} from 'lucide-react'

interface DashboardLocationState {
  universityName?: string
  department?: string
  level?: string
}

const featureCards = [
  {
    title: 'Academic workspace',
    description:
      'Keep track of your courses, assignments, deadlines and academic progress.',
    icon: BookOpen,
  },
  {
    title: 'Student community',
    description:
      'Connect with students, join discussions and share experiences.',
    icon: Users,
  },
  {
    title: 'Your stories',
    description:
      'Create a personal space for reflections, experiences and memories.',
    icon: BookHeart,
  },
]

export function DashboardPage() {
  const location = useLocation()
  const state = (location.state ?? {}) as DashboardLocationState

  return (
    <div className='space-y-8'>
      <section className='relative overflow-hidden rounded-2xl bg-brand px-6 py-8 text-white sm:px-8 sm:py-10'>
        <div className='relative z-10 max-w-2xl'>
          <p className='mb-3 text-sm font-medium text-white/75'>
            YOUR CAMPUSFLOW SPACE
          </p>

          <h2 className='text-2xl font-bold tracking-tight sm:text-3xl'>
            Welcome to CampusFlow!
          </h2>

          <p className='mt-3 max-w-xl text-sm leading-6 text-white/80 sm:text-base'>
            Your academic life, stories and student connections have a home.
            This is where your journey takes shape.
          </p>

          {state.universityName && (
            <div className='mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-sm text-white'>
              <GraduationCap size={17} />
              {state.universityName}
            </div>
          )}
        </div>

        <div
          aria-hidden='true'
          className='absolute -right-12 -top-16 h-64 w-64 rounded-full border-35 border-white/5'
        />
      </section>

      <section>
        <div className='mb-4'>
          <h2 className='text-lg font-semibold text-text-primary'>
            Your academic profile
          </h2>
          <p className='mt-1 text-sm text-text-secondary'>
            A quick overview of your student information.
          </p>
        </div>

        <div className='grid gap-4 sm:grid-cols-3'>
          <div className='rounded-xl border border-border bg-surface p-5'>
            <p className='text-xs font-medium text-text-secondary'>
              University
            </p>
            <p className='mt-2 text-sm font-semibold text-text-primary'>
              {state.universityName ?? 'Not provided'}
            </p>
          </div>

          <div className='rounded-xl border border-border bg-surface p-5'>
            <p className='text-xs font-medium text-text-secondary'>
              Department
            </p>
            <p className='mt-2 text-sm font-semibold text-text-primary'>
              {state.department ?? 'Not provided'}
            </p>
          </div>

          <div className='rounded-xl border border-border bg-surface p-5'>
            <p className='text-xs font-medium text-text-secondary'>
              Current level
            </p>
            <p className='mt-2 text-sm font-semibold text-text-primary'>
              {state.level ?? 'Not provided'}
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className='mb-4'>
          <h2 className='text-lg font-semibold text-text-primary'>
            Explore CampusFlow
          </h2>
          <p className='mt-1 text-sm text-text-secondary'>
            The tools and spaces we're building for your student experience.
          </p>
        </div>

        <div className='grid gap-4 lg:grid-cols-3'>
          {featureCards.map(feature => {
            const Icon = feature.icon

            return (
              <article
                key={feature.title}
                className='rounded-xl border border-border bg-surface p-5'
              >
                <div className='flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand'>
                  <Icon size={21} />
                </div>

                <h3 className='mt-4 font-semibold text-text-primary'>
                  {feature.title}
                </h3>

                <p className='mt-2 text-sm leading-6 text-text-secondary'>
                  {feature.description}
                </p>

                <div className='mt-5 flex items-center gap-2 text-xs font-semibold text-text-secondary'>
                  Coming soon
                  <ArrowRight size={14} />
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}
