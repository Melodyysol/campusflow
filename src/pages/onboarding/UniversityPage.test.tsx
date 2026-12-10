import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { AcademicDetailsPage } from './AcademicDetailsPage'
import { UniversityPage } from './UniversityPage'

function renderUniversityPage() {
  return render(
    <MemoryRouter initialEntries={['/onboarding/university']}>
      <Routes>
        <Route path='/onboarding/university' element={<UniversityPage />} />
        <Route
          path='/onboarding/academic-details'
          element={<AcademicDetailsPage />}
        />
      </Routes>
    </MemoryRouter>
  )
}

describe('UniversityPage', () => {
  it('renders the university onboarding page', () => {
    renderUniversityPage()

    expect(
      screen.getByRole('heading', { name: /where do you study/i })
    ).toBeInTheDocument()

    expect(screen.getByLabelText(/search universities/i)).toBeInTheDocument()
  })

  it('displays universities', () => {
    renderUniversityPage()

    expect(screen.getByText('University of Ilorin')).toBeInTheDocument()
    expect(screen.getByText('University of Lagos')).toBeInTheDocument()
  })

  it('filters universities by search query', async () => {
    const user = userEvent.setup()
    renderUniversityPage()

    await user.type(screen.getByLabelText(/search universities/i), 'Ilorin')

    expect(screen.getByText('University of Ilorin')).toBeInTheDocument()
    expect(screen.queryByText('University of Lagos')).not.toBeInTheDocument()
  })

  it('enables continue after selecting a university', async () => {
    const user = userEvent.setup()
    renderUniversityPage()

    const continueButton = screen.getByRole('button', { name: /continue/i })

    expect(continueButton).toBeDisabled()

    await user.click(screen.getByText('University of Ilorin'))

    expect(continueButton).toBeEnabled()
  })

  it('allows a student to request a missing university', async () => {
    const user = userEvent.setup()
    renderUniversityPage()

    await user.click(
      screen.getByRole('button', { name: /request university/i })
    )

    expect(screen.getByLabelText(/university name/i)).toBeInTheDocument()

    await user.type(
      screen.getByLabelText(/university name/i),
      'Kwara State University'
    )

    await user.click(screen.getByRole('button', { name: /submit request/i }))

    expect(screen.getByRole('status')).toHaveTextContent(
      /Kwara State University/i
    )
  })

  it('navigates to academic details with the selected university', async () => {
    const user = userEvent.setup()
    renderUniversityPage()

    await user.click(screen.getByText('University of Ilorin'))

    await user.click(screen.getByRole('button', { name: /continue/i }))

    expect(
      await screen.findByRole('heading', {
        name: /tell us about your studies/i,
      })
    ).toBeInTheDocument()

    expect(screen.getByText('University of Ilorin')).toBeInTheDocument()
  })

  it('preserves the selected university when navigating back from academic details', async () => {
    const user = userEvent.setup()

    renderUniversityPage()

    // Select a university and continue.
    await user.click(screen.getByText('University of Ilorin'))
    await user.click(screen.getByRole('button', { name: /continue/i }))

    // Confirm we reached Academic Details.
    expect(
      await screen.findByRole('heading', {
        name: /tell us about your studies/i,
      })
    ).toBeInTheDocument()

    // Navigate back to University.
    await user.click(screen.getByRole('link', { name: /back/i }))

    // The selection should still be available.
    const continueButton = await screen.findByRole('button', {
      name: /continue/i,
    })

    expect(continueButton).toBeEnabled()

    // Continue again without selecting a university.
    await user.click(continueButton)

    // Confirm the university information is still carried forward.
    expect(
      await screen.findByRole('heading', {
        name: /tell us about your studies/i,
      })
    ).toBeInTheDocument()

    expect(screen.getByText('University of Ilorin')).toBeInTheDocument()
  })
})
