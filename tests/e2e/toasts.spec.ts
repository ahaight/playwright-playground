import { test, expect } from '@playwright/test'
import { ToastsPage } from '../pages/toasts.page'

test.describe('Toasts', () => {
  test('shows success message', async ({ page }) => {
    const toasts = new ToastsPage(page)
    await toasts.goto()
    await expect(toasts.heading).toBeVisible()
    await toasts.successToastButton.click()
    await expect(page.getByText('Saved successfully.')).toBeVisible()
  })

  test('shows error message', async ({ page }) => {
    const toasts = new ToastsPage(page)
    await toasts.goto()
    await toasts.errorToastButton.click()
    await expect(page.getByText('Something went wrong.')).toBeVisible()
  })
})
