import { useLocation, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Sparkles,
} from 'lucide-react'
import { academicData } from '../../data/academicData'
import { interests as availableInterests } from '../../data/interests'
import { Button } from '../../components/ui/Button'

interface OnboardingCompleteState {
  universityId?: string
  universityName?: string
  faculty?: string
  department?: string
  level?: string
  interests?: string[]
}

export function OnboardingCompletePage() {
  const location = useLocation()
  const navigate = useNavigate()

  const state = (location.state ?? {}) as OnboardingCompleteState

  const facultyName =
    academicData[state.universityId ?? '']?.find(
      item => item.id === state.faculty
    )?.name ??
    state.faculty ??
    'Not provided'

  const selectedInterests = availableInterests.filter(item =>
    state.interests?.includes(item.id)
  )

  const handleContinue = () => {
    navigate('/dashboard', {
      state: {
        universityId: state.universityId,
        universityName: state.universityName,
        faculty: state.faculty,
        department: state.department,
        level: state.level,
        interests: state.interests ?? [],
      },
    })
  }

  const handleReview = () => {
    navigate('/onboarding/interests', {
      state: {
        universityId: state.universityId,
        universityName: state.universityName,
        faculty: state.faculty,
        department: state.department,
        level: state.level,
        interests: state.interests ?? [],
      },
    })
  }

  return (
    <main className='flex min-h-screen items-center justify-center bg-background px-4 py-10 sm:px-6'>
      <div className='w-full max-w-xl'>
        <div className='rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8'>
          <div className='mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600'>
            <CheckCircle2 size={30} />
          </div>

          <p className='mb-2 text-sm font-semibold text-brand'>
            STEP 5 OF 5 · 100% COMPLETE
          </p>

          <h1 className='text-3xl font-bold tracking-tight text-text-primary'>
            You're all set!
          </h1>

          <p className='mt-3 text-sm leading-6 text-text-secondary'>
            Your CampusFlow onboarding journey is complete. Here's a quick look
            at the details you've provided.
          </p>

          <div className='mt-8 space-y-5'>
            <section>
              <div className='mb-3 flex items-center gap-2 text-sm font-semibold text-text-primary'>
                <GraduationCap size={18} />
                Academic details
              </div>

              <div className='space-y-3 rounded-xl border border-border p-4'>
                <div>
                  <p className='text-xs text-text-secondary'>University</p>
                  <p className='mt-1 text-sm font-medium text-text-primary'>
                    {state.universityName ?? 'Not provided'}
                  </p>
                </div>

                <div>
                  <p className='text-xs text-text-secondary'>Faculty</p>
                  <p className='mt-1 text-sm font-medium text-text-primary'>
                    {facultyName}
                  </p>
                </div>

                <div>
                  <p className='text-xs text-text-secondary'>Department</p>
                  <p className='mt-1 text-sm font-medium text-text-primary'>
                    {state.department ?? 'Not provided'}
                  </p>
                </div>

                <div>
                  <p className='text-xs text-text-secondary'>Current level</p>
                  <p className='mt-1 text-sm font-medium text-text-primary'>
                    {state.level ?? 'Not provided'}
                  </p>
                </div>
              </div>
            </section>

            <section>
              <div className='mb-3 flex items-center gap-2 text-sm font-semibold text-text-primary'>
                <Sparkles size={18} />
                Your interests
              </div>

              {selectedInterests.length > 0 ? (
                <div className='flex flex-wrap gap-2'>
                  {selectedInterests.map(item => (
                    <span
                      key={item.id}
                      className='rounded-full border border-border bg-background px-3 py-2 text-sm text-text-primary'
                    >
                      {item.emoji} {item.label}
                    </span>
                  ))}
                </div>
              ) : (
                <p className='rounded-xl border border-border p-4 text-sm text-text-secondary'>
                  You skipped interests. You can explore them later.
                </p>
              )}
            </section>
          </div>

          <div className='mt-8 rounded-xl bg-brand/5 p-4'>
            <p className='text-sm font-medium text-brand'>
              Welcome to CampusFlow!
            </p>
            <p className='mt-1 text-xs leading-5 text-text-secondary'>
              Your academic space is taking shape. Let's make it yours.
            </p>
          </div>

          <div className='mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between'>
            <Button
              type='button'
              variant='ghost'
              onClick={handleReview}
              className='border border-border'
            >
              <ArrowLeft size={17} />
              Review details
            </Button>

            <Button type='button' onClick={handleContinue}>
              Continue to CampusFlow
              <ArrowRight size={17} />
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
}
