import { useMemo, useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Building2, Check, Search } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { universities } from '../../data/universities'

export function UniversityPage() {
  const navigate = useNavigate()
  const location = useLocation()

  const [selectedUniversity, setSelectedUniversity] = useState(() => {
    return location.state?.universityId ?? ''
  })
  const [search, setSearch] = useState('')
  const [showRequestForm, setShowRequestForm] = useState(false)
  const [requestedUniversity, setRequestedUniversity] = useState('')
  const [requestMessage, setRequestMessage] = useState('')

  const filteredUniversities = useMemo(() => {
    const query = search.trim().toLowerCase()

    if (!query) return universities

    return universities.filter(university =>
      `${university.name} ${university.location}`.toLowerCase().includes(query)
    )
  }, [search, universities])

  const handleRequestUniversity = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!requestedUniversity.trim()) return

    setRequestMessage(
      `“${requestedUniversity.trim()}” has been added to your request preview. Actual submission will be enabled later.`
    )
  }

  return (
    <main className='min-h-screen bg-background px-4 py-10 sm:px-6'>
      <div className='mx-auto max-w-2xl'>
        <Link
          to='/onboarding/university'
          state={{
            universityId: location.state?.universityId,
            universityName: location.state?.universityName,
          }}
          className='mb-8 inline-flex items-center gap-2 text-sm text-text-secondary hover:text-brand'
        >
          <ArrowLeft size={16} />
          Back
        </Link>

        {/* Progress */}
        <div className='mb-8'>
          <div className='mb-2 flex items-center justify-between text-xs text-text-secondary'>
            <span>Step 2 of 5</span>
            <span>40% complete</span>
          </div>

          <div className='h-2 overflow-hidden rounded-full bg-slate-200'>
            <div className='h-full w-2/5 rounded-full bg-brand' />
          </div>
        </div>

        <div className='mb-8'>
          <div className='mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand/5 text-brand'>
            <Building2 size={24} />
          </div>

          <h1 className='text-3xl font-bold tracking-tight text-text-primary'>
            Where do you study?
          </h1>

          <p className='mt-2 text-sm leading-6 text-text-secondary'>
            Choose your university so we can personalise your academic spaces
            and connect you with the right student community.
          </p>
        </div>

        {/* Search */}
        <div className='relative mb-5'>
          <Search
            size={18}
            className='pointer-events-none absolute left-3 top-2/3 z-10 -translate-y-1/2 text-text-secondary'
          />

          <Input
            label='Search universities'
            placeholder='Search by university name or location...'
            value={search}
            onChange={e => setSearch(e.target.value)}
            containerClassName='[&_input]:pl-10'
          />
        </div>

        {/* University options */}
        <div className='space-y-2'>
          {filteredUniversities.map(university => {
            const isSelected = selectedUniversity === university.id

            return (
              <button
                key={university.id}
                type='button'
                onClick={() => setSelectedUniversity(university.id)}
                className={`flex w-full items-center justify-between rounded-xl border p-4 text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'border-brand bg-brand/5 ring-2 ring-brand/10'
                    : 'border-border bg-surface hover:border-slate-400'
                }`}
              >
                <div>
                  <p className='text-sm font-semibold text-text-primary'>
                    {university.name}
                  </p>
                  <p className='mt-1 text-xs text-text-secondary'>
                    {university.location}
                  </p>
                </div>

                <div
                  className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                    isSelected
                      ? 'border-brand bg-brand text-white'
                      : 'border-slate-300'
                  }`}
                >
                  {isSelected && <Check size={13} />}
                </div>
              </button>
            )
          })}

          {filteredUniversities.length === 0 && (
            <div className='rounded-xl border border-dashed border-border p-6 text-center'>
              <Building2
                size={28}
                className='mx-auto mb-3 text-text-secondary'
              />
              <p className='text-sm font-medium text-text-primary'>
                No university found
              </p>
              <p className='mt-1 text-sm text-text-secondary'>
                Try a different search or request your university below.
              </p>
            </div>
          )}
        </div>

        {/* Request missing university */}
        <div className='mt-6 rounded-xl border border-border bg-surface p-4'>
          {!showRequestForm ? (
            <div className='flex flex-col justify-between gap-3 sm:flex-row sm:items-center'>
              <div>
                <p className='text-sm font-medium text-text-primary'>
                  Can't find your university?
                </p>
                <p className='mt-1 text-xs text-text-secondary'>
                  Let us know which institution is missing.
                </p>
              </div>

              <Button
                type='button'
                variant='outline'
                size='sm'
                onClick={() => setShowRequestForm(true)}
              >
                Request university
              </Button>
            </div>
          ) : (
            <form onSubmit={handleRequestUniversity} className='space-y-3'>
              <Input
                label='University name'
                placeholder='Enter full university name'
                value={requestedUniversity}
                onChange={e => {
                  setRequestedUniversity(e.target.value)
                  setRequestMessage('')
                }}
              />

              <div className='flex gap-2'>
                <Button type='submit' size='sm'>
                  Submit request
                </Button>

                <Button
                  type='button'
                  variant='ghost'
                  size='sm'
                  onClick={() => {
                    setShowRequestForm(false)
                    setRequestMessage('')
                  }}
                >
                  Cancel
                </Button>
              </div>

              {requestMessage && (
                <p role='status' className='text-sm text-text-secondary'>
                  {requestMessage}
                </p>
              )}
            </form>
          )}
        </div>

        {/* Continue */}
        <div className='mt-8'>
          <Button
            className='w-full'
            disabled={!selectedUniversity}
            onClick={() => {
              const university = universities.find(
                item => item.id === selectedUniversity
              )

              if (!university) return

              navigate('/onboarding/academic-details', {
                state: {
                  universityId: university.id,
                  universityName: university.name,
                },
              })
            }}
          >
            Continue
            <ArrowRight size={16} />
          </Button>

          {requestMessage && !showRequestForm && (
            <p
              role='status'
              className='mt-3 text-center text-sm text-text-secondary'
            >
              {requestMessage}
            </p>
          )}
        </div>
      </div>
    </main>
  )
}
