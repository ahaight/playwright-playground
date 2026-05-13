import { test, expect } from '@playwright/test'
import { HomePage } from '../pages/home.page'

test.describe('Home', () => {
  test('shows practice area links', async ({ page }) => {
    const home = new HomePage(page)
    await home.goto()
    await expect(home.practiceAreasHeading).toBeVisible()
    await expect(home.formsLink).toBeVisible()
    await expect(home.dataTableLink).toBeVisible()
  })
})
