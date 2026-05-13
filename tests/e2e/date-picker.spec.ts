import { test, expect } from '@playwright/test'
import { DatePickerPage } from '../pages/date-picker.page'

test.describe('Date picker', () => {
  test('shows default selected ISO date', async ({ page }) => {
    const picker = new DatePickerPage(page)
    await picker.goto()
    await expect(picker.heading).toBeVisible()
    await expect(picker.selectedDateIso).toHaveText('2026-04-15')
  })

  test('picking a day updates ISO display', async ({ page }) => {
    const picker = new DatePickerPage(page)
    await picker.goto()
    await picker.appointmentTrigger.click()
    await expect(picker.calendarDialog).toBeVisible()
    await picker.calendarDialog
      .getByRole('button', { name: /April 20th, 2026/ })
      .click()
    await expect(picker.selectedDateIso).toHaveText('2026-04-20')
  })
})
