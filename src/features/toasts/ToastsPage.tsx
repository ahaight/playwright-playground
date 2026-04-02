import { toast } from 'sonner'

export function ToastsPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Toasts
      </h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Sonner toasts appear top-right. Use{' '}
        <code className="rounded bg-zinc-200 px-1 dark:bg-zinc-800">
          getByRole(&apos;status&apos;)
        </code>{' '}
        or text content to assert.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          className="rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
          onClick={() => toast.success('Saved successfully.')}
        >
          Success toast
        </button>
        <button
          type="button"
          className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
          onClick={() => toast.error('Something went wrong.')}
        >
          Error toast
        </button>
        <button
          type="button"
          className="rounded-md bg-zinc-700 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
          onClick={() => toast.info('Here is some information.')}
        >
          Info toast
        </button>
        <button
          type="button"
          className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium dark:border-zinc-600"
          onClick={() =>
            toast('Persistent toast', {
              duration: Infinity,
              description: 'Dismiss with the close button.',
            })
          }
        >
          Persistent toast
        </button>
        <button
          type="button"
          className="rounded-md border border-violet-300 px-4 py-2 text-sm font-medium text-violet-800 dark:border-violet-700 dark:text-violet-200"
          onClick={() =>
            toast.promise(
              new Promise((resolve) => setTimeout(() => resolve('Done'), 1500)),
              {
                loading: 'Loading…',
                success: 'Async work finished.',
                error: 'Failed.',
              },
            )
          }
        >
          Promise toast
        </button>
      </div>
    </div>
  )
}
