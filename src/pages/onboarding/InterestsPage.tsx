import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { interests } from '../../data/interests'

interface InterestsLocationState {
  universityId?: string
  universityName?: string
  faculty?: string
  department?: string
  level?: string
}

export function InterestsPage() {
  const location = useLocation()
  const navigate = useNavigate()

  const state = location.state as InterestsLocationState | null

  const [selectedInterests, setSelectedInterests] = useState<string[]>([])

  const toggleInterest = (interestId: string) => {
    setSelectedInterests(current =>
      current.includes(interestId)
        ? current.filter(item => item !== interestId)
        : [...current, interestId]
    )
  }

  const handleContinue = () => {
    navigate('/onboarding/complete', {
      state: {
        ...state,
        interests: selectedInterests,
      },
    })
  }

  const handleSkip = () => {
    navigate('/onboarding/complete', {
      state: {
        ...state,
        interests: [],
      },
    })
  }

  return (
    <main className='min-h-screen bg-background px-4 py-10 sm:px-6'>
      <div className='mx-auto max-w-3xl'>
        <button
          type='button'
          onClick={() =>
            navigate('/onboarding/academic-details', {
              state: {
                universityId: state?.universityId,
                universityName: state?.universityName,
                faculty: state?.faculty,
                department: state?.department,
                level: state?.level,
              },
            })
          }
          className='mb-8 inline-flex cursor-pointer items-center gap-2 text-sm text-text-secondary transition hover:text-brand'
        >
          <ArrowLeft size={16} />
          Back
        </button>

        {/* Progress */}
        <div className='mb-8'>
          <div className='mb-2 flex items-center justify-between text-xs text-text-secondary'>
            <span>Step 4 of 5</span>
            <span>80% complete</span>
          </div>

          <div className='h-2 overflow-hidden rounded-full bg-slate-200'>
            <div className='h-full w-4/5 rounded-full bg-brand' />
          </div>
        </div>

        {/* Heading */}
        <div className='mb-8'>
          <div className='mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand/5 text-brand'>
            <Sparkles size={24} />
          </div>

          <h1 className='text-3xl font-bold tracking-tight text-text-primary'>
            What are you interested in?
          </h1>

          <p className='mt-2 max-w-xl text-sm leading-6 text-text-secondary'>
            Help us make CampusFlow more relevant to you. Choose the topics you
            enjoy, want to learn about, or would love to connect with other
            students over.
          </p>
        </div>

        {/* Selection summary */}
        <div className='mb-5 flex items-center justify-between rounded-lg border border-border bg-surface p-3'>
          <p className='text-sm text-text-secondary'>
            Select all that interest you.
          </p>

          <span className='rounded-full bg-brand/5 px-3 py-1 text-xs font-semibold text-brand'>
            {selectedInterests.length} selected
          </span>
        </div>

        {/* Interest cards */}
        <div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
          {interests.map(interest => {
            const isSelected = selectedInterests.includes(interest.id)

            return (
              <button
                key={interest.id}
                type='button'
                aria-label={interest.label}
                aria-pressed={isSelected}
                onClick={() => toggleInterest(interest.id)}
                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 text-left transition ${
                  isSelected
                    ? 'border-brand bg-brand/5 ring-1 ring-brand'
                    : 'border-border bg-surface hover:border-slate-400'
                }`}
              >
                <span className='flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-background text-xl'>
                  {interest.emoji}
                </span>

                <span className='min-w-0 flex-1'>
                  <span className='block text-sm font-semibold text-text-primary'>
                    {interest.label}
                  </span>
                  <span className='mt-1 block text-xs leading-5 text-text-secondary'>
                    {interest.description}
                  </span>
                </span>

                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs ${
                    isSelected
                      ? 'border-brand bg-brand text-white'
                      : 'border-border text-transparent'
                  }`}
                  aria-hidden='true'
                >
                  ✓
                </span>
              </button>
            )
          })}
        </div>

        {/* Actions */}
        <div className='mt-8 space-y-3'>
          <Button type='button' className='w-full' onClick={handleContinue}>
            Continue
            <ArrowRight size={16} />
          </Button>

          <button
            type='button'
            onClick={handleSkip}
            className='w-full cursor-pointer py-2 text-sm font-medium text-text-secondary transition hover:text-brand'
          >
            Skip for now
          </button>
        </div>
      </div>
    </main>
  )
}
