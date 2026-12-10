import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { InterestsPage } from './InterestsPage'
import { OnboardingCompletePage } from './OnboardingCompletePage'
import { AcademicDetailsPage } from './AcademicDetailsPage'

const academicState = {
  universityId: 'unilorin',
  universityName: 'University of Ilorin',
  faculty: 'engineering',
  department: 'Computer Engineering',
  level: '100 Level',
}

function renderInterestsPage() {
  return render(
    <MemoryRouter
      initialEntries={[
        {
          pathname: '/onboarding/interests',
          state: academicState,
        },
      ]}
    >
      <Routes>
        <Route path='/onboarding/interests' element={<InterestsPage />} />
        <Route
          path='/onboarding/complete'
          element={<OnboardingCompletePage />}
        />
        <Route
          path='/onboarding/academic-details'
          element={<AcademicDetailsPage />}
        />
      </Routes>
    </MemoryRouter>
  )
}

describe('InterestsPage', () => {
  it('renders the interests heading and categories', () => {
    renderInterestsPage()

    expect(
      screen.getByRole('button', { name: 'Technology' })
    ).toBeInTheDocument()

    expect(screen.getByRole('button', { name: 'Business' })).toBeInTheDocument()

    expect(screen.getByRole('button', { name: 'Sports' })).toBeInTheDocument()
  })

  it('allows selecting multiple interests', async () => {
    const user = userEvent.setup()
    renderInterestsPage()

    const technology = screen.getByRole('button', {
      name: 'Technology',
    })

    const sports = screen.getByRole('button', {
      name: 'Sports',
    })

    await user.click(technology)
    await user.click(sports)

    expect(technology).toHaveAttribute('aria-pressed', 'true')
    expect(sports).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText('2 selected')).toBeInTheDocument()
  })

  it('allows deselecting an interest', async () => {
    const user = userEvent.setup()
    renderInterestsPage()

    const technology = screen.getByRole('button', { name: /technology/i })

    await user.click(technology)
    await user.click(technology)

    expect(technology).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByText('0 selected')).toBeInTheDocument()
  })

  it('continues with selected interests and academic details', async () => {
    const user = userEvent.setup()
    renderInterestsPage()

    await user.click(screen.getByRole('button', { name: 'Technology' }))
    await user.click(screen.getByRole('button', { name: 'Sports' }))
    await user.click(screen.getByRole('button', { name: /continue/i }))

    expect(
      await screen.findByRole('heading', { name: /you're all set/i })
    ).toBeInTheDocument()

    expect(screen.getByText('University of Ilorin')).toBeInTheDocument()
    expect(screen.getByText('Computer Engineering')).toBeInTheDocument()
    expect(screen.getByText('100 Level')).toBeInTheDocument()
  })

  it('allows skipping interests and continues with an empty selection', async () => {
    const user = userEvent.setup()
    renderInterestsPage()

    await user.click(screen.getByRole('button', { name: /skip for now/i }))

    expect(
      await screen.findByRole('heading', { name: /you're all set/i })
    ).toBeInTheDocument()

    expect(screen.getByText(/you skipped interests/i)).toBeInTheDocument()

    expect(screen.getByText('University of Ilorin')).toBeInTheDocument()
  })

  it('returns to academic details with previous selections', async () => {
    const user = userEvent.setup()
    renderInterestsPage()

    await user.click(screen.getByRole('button', { name: /back/i }))

    expect(
      await screen.findByRole('heading', {
        name: /tell us about your studies/i,
      })
    ).toBeInTheDocument()

    expect(screen.getByLabelText(/faculty/i)).toHaveValue('engineering')
    expect(screen.getByLabelText(/department/i)).toHaveValue(
      'Computer Engineering'
    )
    expect(screen.getByLabelText(/current level/i)).toHaveValue('100 Level')
  })
})

describe('OnboardingCompletePage', () => {
  it('renders a completion message when opened directly', () => {
    render(
      <MemoryRouter>
        <OnboardingCompletePage />
      </MemoryRouter>
    )

    expect(
      screen.getByRole('heading', { name: /you're all set/i })
    ).toBeInTheDocument()
  })
})
