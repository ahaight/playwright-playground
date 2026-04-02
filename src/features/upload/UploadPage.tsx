import { useState } from 'react'
import { toast } from 'sonner'

function formatBytes(n: number): string {
  if (n < 1024) return `${n} B`
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`
  return `${(n / (1024 * 1024)).toFixed(1)} MB`
}

export function UploadPage() {
  const [single, setSingle] = useState<File | null>(null)
  const [multi, setMulti] = useState<File[]>([])

  return (
    <div>
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        File upload
      </h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Files are listed in the browser only (no server). Submit shows a success
        toast.
      </p>

      <form
        className="mt-8 max-w-lg space-y-8"
        onSubmit={(e) => {
          e.preventDefault()
          toast.success('Upload simulated — files were not sent anywhere.')
        }}
      >
        <div>
          <label htmlFor="file-single" className="block text-sm font-medium">
            Single file
          </label>
          <input
            id="file-single"
            name="file-single"
            type="file"
            className="mt-2 block w-full text-sm text-zinc-600 file:mr-4 file:rounded-md file:border-0 file:bg-violet-100 file:px-4 file:py-2 file:text-sm file:font-medium file:text-violet-900 dark:text-zinc-400 dark:file:bg-violet-950 dark:file:text-violet-100"
            onChange={(e) => setSingle(e.target.files?.[0] ?? null)}
          />
          {single && (
            <ul className="mt-2 text-sm" data-testid="single-file-list">
              <li>
                {single.name} — {formatBytes(single.size)}
              </li>
            </ul>
          )}
        </div>

        <div>
          <label htmlFor="file-multi" className="block text-sm font-medium">
            Multiple files
          </label>
          <input
            id="file-multi"
            name="file-multi"
            type="file"
            multiple
            className="mt-2 block w-full text-sm text-zinc-600 file:mr-4 file:rounded-md file:border-0 file:bg-violet-100 file:px-4 file:py-2 file:text-sm file:font-medium file:text-violet-900 dark:text-zinc-400 dark:file:bg-violet-950 dark:file:text-violet-100"
            onChange={(e) =>
              setMulti(e.target.files ? Array.from(e.target.files) : [])
            }
          />
          {multi.length > 0 && (
            <ul className="mt-2 list-inside list-disc text-sm" data-testid="multi-file-list">
              {multi.map((f) => (
                <li key={`${f.name}-${f.size}`}>
                  {f.name} — {formatBytes(f.size)}
                </li>
              ))}
            </ul>
          )}
        </div>

        <button
          type="submit"
          className="rounded-md bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700"
        >
          Submit
        </button>
      </form>
    </div>
  )
}
