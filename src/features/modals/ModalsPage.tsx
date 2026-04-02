import * as Dialog from '@radix-ui/react-dialog'
import { useState } from 'react'

export function ModalsPage() {
  const [open, setOpen] = useState(false)
  const [note, setNote] = useState('')
  const [confirmResult, setConfirmResult] = useState<string | null>(null)

  return (
    <div>
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Modals
      </h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Radix dialog below. For native{' '}
        <code className="rounded bg-zinc-200 px-1 dark:bg-zinc-800">
          window.confirm
        </code>
        , use Playwright&apos;s{' '}
        <code className="rounded bg-zinc-200 px-1 dark:bg-zinc-800">
          page.on(&apos;dialog&apos;, …)
        </code>{' '}
        to accept or dismiss.
      </p>

      <div className="mt-8 flex flex-wrap gap-4">
        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger asChild>
            <button
              type="button"
              className="rounded-md bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700"
            >
              Open dialog
            </button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40" />
            <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg border border-zinc-200 bg-white p-6 shadow-lg dark:border-zinc-700 dark:bg-zinc-900">
              <Dialog.Title className="text-lg font-semibold">
                Example dialog
              </Dialog.Title>
              <Dialog.Description className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                Enter a short note and save, or cancel.
              </Dialog.Description>
              <label htmlFor="modal-note" className="mt-4 block text-sm font-medium">
                Note
              </label>
              <input
                id="modal-note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-600 dark:bg-zinc-950"
                placeholder="Optional"
              />
              <div className="mt-6 flex justify-end gap-2">
                <Dialog.Close asChild>
                  <button
                    type="button"
                    className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm dark:border-zinc-600"
                  >
                    Cancel
                  </button>
                </Dialog.Close>
                <Dialog.Close asChild>
                  <button
                    type="button"
                    className="rounded-md bg-violet-600 px-3 py-1.5 text-sm font-medium text-white"
                    onClick={() => setNote(note)}
                  >
                    Save
                  </button>
                </Dialog.Close>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>

        <button
          type="button"
          className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium dark:border-zinc-600"
          onClick={() => {
            const ok = window.confirm('Delete this item permanently?')
            setConfirmResult(ok ? 'You chose OK.' : 'You chose Cancel.')
          }}
        >
          Native confirm
        </button>
      </div>

      {confirmResult && (
        <p className="mt-6 text-sm text-zinc-700 dark:text-zinc-300" role="status">
          {confirmResult}
        </p>
      )}
    </div>
  )
}
