import { useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, GraduationCap } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { academicData, academicLevels } from '../../data/academicData'

interface AcademicLocationState {
  universityId?: string
  universityName?: string
  faculty?: string
  department?: string
  level?: string
}

export function AcademicDetailsPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const state = location.state as AcademicLocationState | null

  const universityId = state?.universityId ?? ''
  const universityName = state?.universityName ?? 'Your university'

  const [faculty, setFaculty] = useState(state?.faculty ?? '')
  const [department, setDepartment] = useState(state?.department || '')
  const [level, setLevel] = useState(state?.level || '')
  const [message, setMessage] = useState('')

  const faculties = academicData[universityId] ?? []

  const departments = useMemo(() => {
    return faculties.find(item => item.id === faculty)?.departments ?? []
  }, [faculties, faculty])

  const handleFacultyChange = (value: string) => {
    setFaculty(value)
    setDepartment('')
    setMessage('')
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!faculty || !department || !level) {
      setMessage('Please complete all academic details.')
      return
    }

    navigate('/onboarding/interests', {
      state: {
        universityId,
        universityName,
        faculty,
        department,
        level,
      },
    })
  }

  return (
    <main className='min-h-screen bg-background px-4 py-10 sm:px-6'>
      <div className='mx-auto max-w-2xl'>
        <Link
          to='/onboarding/university'
          state={{
            universityId,
            universityName,
          }}
          className='mb-8 inline-flex items-center gap-2 text-sm text-text-secondary hover:text-brand'
        >
          <ArrowLeft size={16} />
          Back
        </Link>

        {/* Progress */}
        <div className='mb-8'>
          <div className='mb-2 flex items-center justify-between text-xs text-text-secondary'>
            <span>Step 3 of 5</span>
            <span>60% complete</span>
          </div>

          <div className='h-2 overflow-hidden rounded-full bg-slate-200'>
            <div className='h-full w-3/5 rounded-full bg-brand' />
          </div>
        </div>

        {/* Heading */}
        <div className='mb-8'>
          <div className='mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand/5 text-brand'>
            <GraduationCap size={24} />
          </div>

          <h1 className='text-3xl font-bold tracking-tight text-text-primary'>
            Tell us about your studies
          </h1>

          <p className='mt-2 text-sm leading-6 text-text-secondary'>
            Let's set up your academic space based on your current programme.
          </p>

          <div className='mt-4 rounded-lg border border-border bg-surface p-3'>
            <p className='text-xs text-text-secondary'>Selected university</p>
            <p className='mt-1 text-sm font-medium text-text-primary'>
              {universityName}
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className='space-y-5'>
          {/* Faculty */}
          <div className='space-y-1.5'>
            <label
              htmlFor='faculty'
              className='block text-sm font-medium text-text-primary'
            >
              Faculty
            </label>

            <select
              id='faculty'
              value={faculty}
              onChange={e => handleFacultyChange(e.target.value)}
              className='h-11 w-full cursor-pointer rounded-control border border-border bg-surface px-3.5 text-sm text-text-primary outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/10'
              required
            >
              <option value=''>Select your faculty</option>
              {faculties.map(item => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          {/* Department */}
          <div className='space-y-1.5'>
            <label
              htmlFor='department'
              className='block text-sm font-medium text-text-primary'
            >
              Department
            </label>

            <select
              id='department'
              value={department}
              onChange={e => {
                setDepartment(e.target.value)
                setMessage('')
              }}
              disabled={!faculty}
              required
              className='h-11 w-full cursor-pointer rounded-control border border-border bg-surface px-3.5 text-sm text-text-primary outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/10 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400'
            >
              <option value=''>
                {faculty ? 'Select your department' : 'Select faculty first'}
              </option>

              {departments.map(item => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* Level */}
          <div className='space-y-1.5'>
            <label
              htmlFor='level'
              className='block text-sm font-medium text-text-primary'
            >
              Current level
            </label>

            <select
              id='level'
              value={level}
              onChange={e => {
                setLevel(e.target.value)
                setMessage('')
              }}
              required
              className='h-11 w-full cursor-pointer rounded-control border border-border bg-surface px-3.5 text-sm text-text-primary outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/10'
            >
              <option value=''>Select your level</option>

              {academicLevels.map(item => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <Button type='submit' className='w-full'>
            Continue
            <ArrowRight size={16} />
          </Button>

          {message && (
            <p
              role='status'
              className='rounded-lg bg-brand/5 p-3 text-sm leading-5 text-text-secondary'
            >
              {message}
            </p>
          )}
        </form>
      </div>
    </main>
  )
}
