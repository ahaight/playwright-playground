import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { isUsernameAvailable } from '../../lib/checkUsername'

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const formSchema = z
  .object({
    name: z.string().min(1, 'Name is required'),
    email: z
      .string()
      .min(1, 'Email is required')
      .regex(emailRegex, 'Enter a valid email address'),
    password: z
      .string()
      .min(1, 'Password is required')
      .min(8, 'Password must be at least 8 characters'),
    username: z.string().min(1, 'Username is required'),
  })
  .superRefine(async (data, ctx) => {
    const ok = await isUsernameAvailable(data.username)
    if (!ok) {
      ctx.addIssue({
        code: 'custom',
        message: 'Username is not available (try another)',
        path: ['username'],
      })
    }
  })

type FormValues = z.infer<typeof formSchema>

export function FormsPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    mode: 'onSubmit',
    defaultValues: {
      name: '',
      email: '',
      password: '',
      username: '',
    },
  })

  const [submitted, setSubmitted] = useState(false)

  return (
    <div>
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Forms
      </h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Async username check simulates an API (400–800ms). Usernames{' '}
        <code className="rounded bg-zinc-200 px-1 dark:bg-zinc-800">taken</code>
        ,{' '}
        <code className="rounded bg-zinc-200 px-1 dark:bg-zinc-800">admin</code>
        ,{' '}
        <code className="rounded bg-zinc-200 px-1 dark:bg-zinc-800">system</code>
        , and{' '}
        <code className="rounded bg-zinc-200 px-1 dark:bg-zinc-800">root</code>{' '}
        fail validation.
      </p>

      <form
        className="mt-8 max-w-md space-y-4"
        onSubmit={handleSubmit(() => {
          setSubmitted(true)
        })}
        noValidate
      >
        <div>
          <label htmlFor="name" className="block text-sm font-medium">
            Full name
          </label>
          <input
            id="name"
            autoComplete="name"
            className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-600 dark:bg-zinc-900"
            {...register('name')}
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600" role="alert">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-600 dark:bg-zinc-900"
            {...register('email')}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600" role="alert">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium">
            Password
          </label>
          <input
            id="password"
            type="password"
            autoComplete="new-password"
            className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-600 dark:bg-zinc-900"
            {...register('password')}
          />
          {errors.password && (
            <p className="mt-1 text-sm text-red-600" role="alert">
              {errors.password.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="username" className="block text-sm font-medium">
            Username
          </label>
          <input
            id="username"
            autoComplete="username"
            className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-600 dark:bg-zinc-900"
            {...register('username')}
          />
          {errors.username && (
            <p className="mt-1 text-sm text-red-600" role="alert">
              {errors.username.message}
            </p>
          )}
        </div>

        <div className="flex gap-2 pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-md bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700 disabled:opacity-50"
          >
            {isSubmitting ? 'Checking…' : 'Submit'}
          </button>
          <button
            type="button"
            className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium dark:border-zinc-600"
            onClick={() => {
              reset()
              setSubmitted(false)
            }}
          >
            Reset
          </button>
        </div>
      </form>

      {submitted && (
        <p
          className="mt-6 text-sm font-medium text-green-700 dark:text-green-400"
          data-testid="form-success"
          role="status"
        >
          Form submitted successfully.
        </p>
      )}
    </div>
  )
}
