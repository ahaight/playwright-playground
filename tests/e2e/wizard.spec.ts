import { test, expect } from '@playwright/test'
import { WizardPage } from '../pages/wizard.page'

test.describe('Wizard', () => {
  test('advances from Welcome to Profile', async ({ page }) => {
    const wizard = new WizardPage(page)
    await wizard.goto()
    await expect(wizard.heading).toBeVisible()
    await expect(wizard.profileHeading).not.toBeVisible()
    await wizard.nextButton.click()
    await expect(wizard.profileHeading).toBeVisible()
    await expect(wizard.cityField).toBeVisible()
  })

  test('blocks Next on Profile when city is empty', async ({ page }) => {
    const wizard = new WizardPage(page)
    await wizard.goto()
    await wizard.nextButton.click()
    await wizard.nextButton.click()
    await expect(wizard.step2Error).toHaveText('City is required to continue.')
  })
})
