import { test, expect } from '@playwright/test'
import { FormsPage } from '../pages/forms.page'

test.describe('Forms', () => {
  test('validates required fields', async ({ page }) => {
    const forms = new FormsPage(page)
    await forms.goto()
    await forms.submit()
    await expect(forms.firstAlert).toContainText('required')
  })

  test('submits after async username check passes', async ({ page }) => {
    const forms = new FormsPage(page)
    await forms.goto()
    await forms.fillRegistrationForm({
      name: 'Test User',
      email: 'test@example.com',
      password: 'password12',
      username: 'myuniqueuser',
    })
    await forms.submit()
    await expect(forms.formSuccess).toBeVisible({
      timeout: 10_000,
    })
  })
})
