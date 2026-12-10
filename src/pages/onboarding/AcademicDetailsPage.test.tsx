import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { AcademicDetailsPage } from './AcademicDetailsPage'

function renderAcademicPage() {
  return render(
    <MemoryRouter
      initialEntries={[
        {
          pathname: '/onboarding/academic-details',
          state: {
            universityId: 'unilorin',
            universityName: 'University of Ilorin',
          },
        },
      ]}
    >
      <AcademicDetailsPage />
    </MemoryRouter>
  )
}

describe('AcademicDetailsPage', () => {
  it('renders academic details form', () => {
    renderAcademicPage()

    expect(
      screen.getByRole('heading', { name: /tell us about your studies/i })
    ).toBeInTheDocument()

    expect(screen.getByLabelText(/faculty/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/department/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/current level/i)).toBeInTheDocument()
  })

  it('disables department until faculty is selected', () => {
    renderAcademicPage()

    expect(screen.getByLabelText(/department/i)).toBeDisabled()
  })

  it('loads departments after selecting faculty', async () => {
    const user = userEvent.setup()
    renderAcademicPage()

    await user.selectOptions(screen.getByLabelText(/faculty/i), 'engineering')

    expect(screen.getByLabelText(/department/i)).toBeEnabled()

    expect(
      screen.getByRole('option', { name: 'Computer Engineering' })
    ).toBeInTheDocument()
  })

  it('allows the student to select department and level', async () => {
    const user = userEvent.setup()
    renderAcademicPage()

    await user.selectOptions(screen.getByLabelText(/faculty/i), 'engineering')

    await user.selectOptions(
      screen.getByLabelText(/department/i),
      'Computer Engineering'
    )

    await user.selectOptions(
      screen.getByLabelText(/current level/i),
      '100 Level'
    )

    expect(screen.getByLabelText(/faculty/i)).toHaveValue('engineering')
    expect(screen.getByLabelText(/department/i)).toHaveValue(
      'Computer Engineering'
    )
    expect(screen.getByLabelText(/current level/i)).toHaveValue('100 Level')
  })

  it('resets department when faculty changes', async () => {
    const user = userEvent.setup()
    renderAcademicPage()

    await user.selectOptions(screen.getByLabelText(/faculty/i), 'engineering')

    await user.selectOptions(
      screen.getByLabelText(/department/i),
      'Computer Engineering'
    )

    await user.selectOptions(
      screen.getByLabelText(/faculty/i),
      'physical-sciences'
    )

    expect(screen.getByLabelText(/department/i)).toHaveValue('')
    expect(
      screen.queryByRole('option', { name: 'Computer Engineering' })
    ).not.toBeInTheDocument()
    expect(
      screen.getByRole('option', { name: 'Computer Science' })
    ).toBeInTheDocument()
  })

  it('shows a preview after completing academic details', async () => {
    const user = userEvent.setup()
    renderAcademicPage()

    await user.selectOptions(screen.getByLabelText(/faculty/i), 'engineering')

    await user.selectOptions(
      screen.getByLabelText(/department/i),
      'Computer Engineering'
    )

    await user.selectOptions(
      screen.getByLabelText(/current level/i),
      '100 Level'
    )

    await user.click(screen.getByRole('button', { name: /continue/i }))

    expect(screen.getByRole('status')).toHaveTextContent(
      /University of Ilorin/i
    )
    expect(screen.getByRole('status')).toHaveTextContent(
      /Computer Engineering/i
    )
    expect(screen.getByRole('status')).toHaveTextContent(/100 Level/i)
  })
})
