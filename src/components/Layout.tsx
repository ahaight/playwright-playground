import { NavLink, Outlet } from 'react-router-dom'
import { Toaster } from 'sonner'
import clsx from 'clsx'

const links = [
  { to: '/', label: 'Home' },
  { to: '/forms', label: 'Forms' },
  { to: '/drag-drop', label: 'Drag & drop' },
  { to: '/wizard', label: 'Wizard' },
  { to: '/modals', label: 'Modals' },
  { to: '/table', label: 'Data table' },
  { to: '/upload', label: 'File upload' },
  { to: '/toasts', label: 'Toasts' },
  { to: '/tabs-accordions', label: 'Tabs & accordions' },
  { to: '/date-picker', label: 'Date picker' },
] as const

export function Layout() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-5xl px-4 py-4">
          <p className="text-xl font-semibold tracking-tight text-violet-600 dark:text-violet-400">
            Playwright Playground
          </p>
          <nav
            className="mt-2 flex flex-wrap gap-1"
            aria-label="Practice areas"
          >
            {links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  clsx(
                    'rounded-md px-2.5 py-1.5 text-sm transition-colors',
                    isActive
                      ? 'bg-violet-100 font-medium text-violet-900 dark:bg-violet-950 dark:text-violet-100'
                      : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800',
                  )
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8 text-left">
        <Outlet />
      </main>
      <Toaster position="top-right" richColors closeButton />
    </div>
  )
}
