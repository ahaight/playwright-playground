import { test, expect } from '@playwright/test'

test.describe('Forms', () => {
  test('validates required fields', async ({ page }) => {
    await page.goto('/#/forms')
    await page.getByRole('button', { name: 'Submit' }).click()
    await expect(page.getByRole('alert').first()).toContainText('required')
  })

  test('submits after async username check passes', async ({ page }) => {
    await page.goto('/#/forms')
    await page.getByLabel('Full name').fill('Test User')
    await page.getByLabel('Email').fill('test@example.com')
    await page.getByLabel('Password').fill('password12')
    await page.getByLabel('Username').fill('myuniqueuser')
    await page.getByRole('button', { name: 'Submit' }).click()
    await expect(page.getByTestId('form-success')).toBeVisible({
      timeout: 10_000,
    })
  })
})
