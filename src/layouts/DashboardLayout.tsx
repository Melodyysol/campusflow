import { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { DashboardSidebar } from '../components/dashboard/DashboardSidebar'
import { DashboardHeader } from '../components/dashboard/DashboardHeader'

export function DashboardLayout() {
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  const openMobileNavigation = () => setIsMobileOpen(true)
  const closeMobileNavigation = () => setIsMobileOpen(false)

  useEffect(() => {
    if (!isMobileOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMobileNavigation()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMobileOpen])

  return (
    <div className='flex min-h-screen bg-background'>
      <DashboardSidebar
        isMobileOpen={isMobileOpen}
        onClose={closeMobileNavigation}
      />

      <div className='flex min-w-0 flex-1 flex-col'>
        <DashboardHeader
          isMobileOpen={isMobileOpen}
          onMenuClick={openMobileNavigation}
        />

        <main className='flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8'>
          <div className='mx-auto w-full max-w-7xl'>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
