import { NavLink } from 'react-router-dom'
import {
  BookOpen,
  CalendarDays,
  Home,
  Settings,
  Users,
  BookHeart,
  X,
} from 'lucide-react'

interface DashboardSidebarProps {
  isMobileOpen: boolean
  onClose: () => void
}

const navigationItems = [{ label: 'Overview', icon: Home, path: '/dashboard' }]

const upcomingItems = [
  { label: 'Academics', icon: BookOpen },
  { label: 'Community', icon: Users },
  { label: 'My Stories', icon: BookHeart },
  { label: 'Timetable', icon: CalendarDays },
]

export function DashboardSidebar({
  isMobileOpen,
  onClose,
}: DashboardSidebarProps) {
  return (
    <>
      {isMobileOpen && (
        <button
          type='button'
          aria-label='Close navigation backdrop'
          onClick={onClose}
          className='fixed inset-0 z-40 bg-black/40 md:hidden'
        />
      )}

      <aside
        id='dashboard-navigation'
        aria-label='Dashboard navigation'
        className={`fixed inset-y-0 left-0 z-50 w-72 flex-col border-r border-border bg-surface transition-transform duration-200 md:static md:z-auto md:flex md:w-64 md:translate-x-0 ${
          isMobileOpen
            ? 'flex translate-x-0'
            : 'hidden -translate-x-full md:flex'
        }`}
      >
        <div className='flex h-20 shrink-0 items-center justify-between border-b border-border px-6'>
          <div className='flex items-center'>
            <div className='flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white'>
              <BookOpen size={20} />
            </div>

            <span className='ml-3 text-lg font-bold tracking-tight text-text-primary'>
              CampusFlow
            </span>
          </div>

          <button
            type='button'
            aria-label='Close navigation'
            onClick={onClose}
            className='rounded-lg p-2 text-text-secondary hover:bg-background md:hidden'
          >
            <X size={20} />
          </button>
        </div>

        <nav
          aria-label='Dashboard navigation'
          className='flex-1 space-y-7 overflow-y-auto px-4 py-7'
        >
          <div>
            <p className='mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-secondary'>
              Workspace
            </p>

            <div className='space-y-1'>
              {navigationItems.map(item => {
                const Icon = item.icon

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end
                    onClick={onClose}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-brand/10 text-brand'
                          : 'text-text-secondary hover:bg-background hover:text-text-primary'
                      }`
                    }
                  >
                    <Icon size={19} />
                    {item.label}
                  </NavLink>
                )
              })}
            </div>
          </div>

          <div>
            <p className='mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-secondary'>
              Coming soon
            </p>

            <div className='space-y-1'>
              {upcomingItems.map(item => {
                const Icon = item.icon

                return (
                  <div
                    key={item.label}
                    aria-disabled='true'
                    className='flex cursor-not-allowed items-center justify-between rounded-xl px-3 py-2.5 text-sm text-text-secondary/70'
                  >
                    <span className='flex items-center gap-3'>
                      <Icon size={19} />
                      {item.label}
                    </span>

                    <span className='text-[10px] font-medium uppercase tracking-wide'>
                      Soon
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </nav>

        <div className='shrink-0 border-t border-border p-4'>
          <div className='flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-text-secondary'>
            <Settings size={19} />
            Settings
            <span className='ml-auto text-[10px]'>Soon</span>
          </div>
        </div>
      </aside>
    </>
  )
}
