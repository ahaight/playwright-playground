import { test, expect } from '@playwright/test'

test.describe('Home', () => {
  test('shows practice area links', async ({ page }) => {
    await page.goto('/')
    await expect(
      page.getByRole('heading', { name: 'Practice areas' }),
    ).toBeVisible()
    const nav = page.getByRole('navigation', { name: 'Practice areas' })
    await expect(nav.getByRole('link', { name: 'Forms', exact: true })).toBeVisible()
    await expect(
      nav.getByRole('link', { name: 'Data table', exact: true }),
    ).toBeVisible()
  })
})
