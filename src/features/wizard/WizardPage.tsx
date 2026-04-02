import { useState } from 'react'

const STEPS = ['Welcome', 'Profile', 'Preferences', 'Done'] as const

export function WizardPage() {
  const [step, setStep] = useState(0)
  const [city, setCity] = useState('')
  const [newsletter, setNewsletter] = useState(false)
  const [step2Error, setStep2Error] = useState('')

  const isLast = step === STEPS.length - 1

  function goNext() {
    if (step === 1) {
      if (!city.trim()) {
        setStep2Error('City is required to continue.')
        return
      }
      setStep2Error('')
    }
    if (step < STEPS.length - 1) setStep((s) => s + 1)
  }

  function goBack() {
    setStep2Error('')
    if (step > 0) setStep((s) => s - 1)
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Wizard
      </h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Step 2 (Profile) requires a city before you can go forward.
      </p>

      <div
        className="mt-6 flex gap-1"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={STEPS.length}
        aria-valuenow={step + 1}
        aria-label="Wizard progress"
      >
        {STEPS.map((label, i) => (
          <div
            key={label}
            className={`h-2 flex-1 rounded-full ${
              i <= step ? 'bg-violet-600' : 'bg-zinc-200 dark:bg-zinc-700'
            }`}
            title={label}
          />
        ))}
      </div>
      <p className="mt-2 text-xs text-zinc-500">
        Step {step + 1} of {STEPS.length}: {STEPS[step]}
      </p>

      <div className="mt-8 min-h-[200px] rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        {step === 0 && (
          <div>
            <h2 className="text-lg font-medium">Welcome</h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              This is a simple multi-step flow for testing Next/Back and gated
              steps.
            </p>
          </div>
        )}
        {step === 1 && (
          <div>
            <h2 className="text-lg font-medium">Profile</h2>
            <label htmlFor="city" className="mt-4 block text-sm font-medium">
              City
            </label>
            <input
              id="city"
              value={city}
              onChange={(e) => {
                setCity(e.target.value)
                setStep2Error('')
              }}
              className="mt-1 w-full max-w-sm rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-600 dark:bg-zinc-950"
              placeholder="e.g. Seattle"
            />
            {step2Error && (
              <p className="mt-2 text-sm text-red-600" role="alert">
                {step2Error}
              </p>
            )}
          </div>
        )}
        {step === 2 && (
          <div>
            <h2 className="text-lg font-medium">Preferences</h2>
            <label className="mt-4 flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={newsletter}
                onChange={(e) => setNewsletter(e.target.checked)}
                className="rounded border-zinc-300"
              />
              Subscribe to newsletter
            </label>
          </div>
        )}
        {step === 3 && (
          <div data-testid="wizard-summary">
            <h2 className="text-lg font-medium">Done</h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Summary
            </p>
            <ul className="mt-2 list-inside list-disc text-sm">
              <li>City: {city || '—'}</li>
              <li>Newsletter: {newsletter ? 'Yes' : 'No'}</li>
            </ul>
          </div>
        )}
      </div>

      <div className="mt-6 flex gap-2">
        <button
          type="button"
          onClick={goBack}
          disabled={step === 0}
          className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium disabled:opacity-40 dark:border-zinc-600"
        >
          Back
        </button>
        {!isLast && (
          <button
            type="button"
            onClick={goNext}
            className="rounded-md bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700"
          >
            Next
          </button>
        )}
      </div>
    </div>
  )
}
