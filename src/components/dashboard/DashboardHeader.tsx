import { Bell, Menu } from 'lucide-react'

interface DashboardHeaderProps {
  isMobileOpen: boolean
  onMenuClick: () => void
}

export function DashboardHeader({
  isMobileOpen,
  onMenuClick,
}: DashboardHeaderProps) {
  return (
    <header className='flex h-20 shrink-0 items-center justify-between border-b border-border bg-surface px-4 sm:px-6 lg:px-8'>
      <div className='flex items-center gap-3'>
        <button
          type='button'
          aria-label={isMobileOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={isMobileOpen}
          aria-controls='dashboard-navigation'
          onClick={onMenuClick}
          className='rounded-lg p-2 text-text-secondary transition-colors hover:bg-background md:hidden'
        >
          <Menu size={21} />
        </button>

        <div>
          <h1 className='text-lg font-semibold text-text-primary'>Overview</h1>
          <p className='hidden text-xs text-text-secondary sm:block'>
            Your academic life, all in one place.
          </p>
        </div>
      </div>

      <div className='flex items-center gap-3'>
        <button
          type='button'
          aria-label='Notifications coming soon'
          title='Notifications coming soon'
          disabled
          className='rounded-full p-2.5 text-text-secondary opacity-60'
        >
          <Bell size={20} />
        </button>

        <div
          aria-label='Student profile'
          className='flex h-9 w-9 items-center justify-center rounded-full bg-brand/10 text-sm font-semibold text-brand'
        >
          S
        </div>
      </div>
    </header>
  )
}
