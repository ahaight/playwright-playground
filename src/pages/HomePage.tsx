import { Link } from 'react-router-dom'

const areas = [
  {
    to: '/forms',
    title: 'Forms',
    description:
      'Required fields, regex email, password length, async username check.',
  },
  {
    to: '/drag-drop',
    title: 'Drag & drop',
    description: 'Reorder a list with @dnd-kit; order is shown as plain text.',
  },
  {
    to: '/wizard',
    title: 'Wizard',
    description: 'Multi-step flow; validation blocks advancing from step 2.',
  },
  {
    to: '/modals',
    title: 'Modals',
    description: 'Radix dialog and native window.confirm.',
  },
  {
    to: '/table',
    title: 'Data table',
    description: 'Sort, filter, pagination on mock rows.',
  },
  {
    to: '/upload',
    title: 'File upload',
    description: 'Single and multiple file inputs, client-side listing.',
  },
  {
    to: '/toasts',
    title: 'Toasts',
    description: 'Sonner notifications for success, error, and info.',
  },
  {
    to: '/tabs-accordions',
    title: 'Tabs & accordions',
    description: 'Radix Tabs and Accordion with distinct panel content.',
  },
  {
    to: '/date-picker',
    title: 'Date picker',
    description: 'react-day-picker with visible ISO date for assertions.',
  },
] as const

export function HomePage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
        Practice areas
      </h1>
      <p className="mt-2 max-w-2xl text-zinc-600 dark:text-zinc-400">
        Each route is a self-contained demo for Playwright exercises. Prefer
        roles and labels; use{' '}
        <code className="rounded bg-zinc-200 px-1 py-0.5 text-sm dark:bg-zinc-800">
          data-testid
        </code>{' '}
        where noted for dynamic content.
      </p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {areas.map(({ to, title, description }) => (
          <li key={to}>
            <Link
              to={to}
              className="block rounded-lg border border-zinc-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
            >
              <span className="font-medium text-violet-700 dark:text-violet-300">
                {title}
              </span>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                {description}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
