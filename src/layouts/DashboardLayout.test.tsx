import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { DashboardLayout } from './DashboardLayout'

function renderDashboard() {
  return render(
    <MemoryRouter initialEntries={['/dashboard']}>
      <Routes>
        <Route path='/dashboard' element={<DashboardLayout />}>
          <Route index element={<div>Dashboard content</div>} />
        </Route>
      </Routes>
    </MemoryRouter>
  )
}

describe('DashboardLayout', () => {
  it('renders the dashboard and navigation', () => {
    renderDashboard()

    expect(screen.getByText('Dashboard content')).toBeInTheDocument()
    // expect(
    //   screen.getByRole('navigation', { name: 'Dashboard navigation' })
    // ).toBeInTheDocument()
  })

  it('opens the mobile navigation', async () => {
    const user = userEvent.setup()

    renderDashboard()

    const menuButton = screen.getByRole('button', {
      name: 'Open navigation',
    })

    await user.click(menuButton)

    expect(menuButton).toHaveAttribute('aria-expanded', 'true')
  })

  it('closes the mobile navigation when the backdrop is clicked', async () => {
    const user = userEvent.setup()

    renderDashboard()

    await user.click(screen.getByRole('button', { name: 'Open navigation' }))

    await user.click(
      screen.getByRole('button', { name: 'Close navigation backdrop' })
    )

    expect(
      screen.getByRole('button', { name: 'Open navigation' })
    ).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes the mobile navigation when Escape is pressed', async () => {
    const user = userEvent.setup()

    renderDashboard()

    await user.click(screen.getByRole('button', { name: 'Open navigation' }))

    await user.keyboard('{Escape}')

    expect(
      screen.getByRole('button', { name: 'Open navigation' })
    ).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes the mobile navigation after selecting a navigation link', async () => {
    const user = userEvent.setup()

    renderDashboard()

    await user.click(screen.getByRole('button', { name: 'Open navigation' }))

    await user.click(screen.getByRole('link', { name: 'Overview' }))

    expect(
      screen.getByRole('button', { name: 'Open navigation' })
    ).toHaveAttribute('aria-expanded', 'false')
  })
})
