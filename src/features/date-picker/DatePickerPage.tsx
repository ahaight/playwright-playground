import { format } from 'date-fns'
import { useState } from 'react'
import { DayPicker } from 'react-day-picker'

export function DatePickerPage() {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<Date | undefined>(() => new Date(2026, 3, 15))

  return (
    <div>
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Date picker
      </h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Open the calendar, pick a day, and read the ISO date below for
        assertions.
      </p>

      <div className="mt-8 max-w-sm">
        <label htmlFor="date-trigger" className="block text-sm font-medium">
          Appointment date
        </label>
        <button
          id="date-trigger"
          type="button"
          aria-expanded={open}
          aria-haspopup="dialog"
          className="mt-2 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-left text-sm dark:border-zinc-600 dark:bg-zinc-900"
          onClick={() => setOpen((o) => !o)}
        >
          {selected
            ? format(selected, 'PPP')
            : 'Pick a date'}
        </button>

        {open && (
          <div
            className="mt-4 rounded-lg border border-zinc-200 bg-white p-3 shadow-lg dark:border-zinc-700 dark:bg-zinc-900"
            role="dialog"
            aria-label="Calendar"
          >
            <DayPicker
              mode="single"
              selected={selected}
              onSelect={(d) => {
                setSelected(d)
                setOpen(false)
              }}
              defaultMonth={selected}
              className="rdp-root"
            />
          </div>
        )}
      </div>

      <p className="mt-8 text-sm text-zinc-600 dark:text-zinc-400">
        Selected (ISO):{' '}
        <span
          className="font-mono text-zinc-900 dark:text-zinc-100"
          data-testid="selected-date"
        >
          {selected ? format(selected, 'yyyy-MM-dd') : 'none'}
        </span>
      </p>
    </div>
  )
}
