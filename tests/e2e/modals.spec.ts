import { test, expect } from '@playwright/test'
import { ModalsPage } from '../pages/modals.page'

test.describe('Modals', () => {
  test('opens Radix dialog and closes with Cancel', async ({ page }) => {
    const modals = new ModalsPage(page)
    await modals.goto()
    await expect(modals.heading).toBeVisible()
    await modals.openDialogButton.click()
    await expect(modals.dialog).toBeVisible()
    await expect(modals.dialog.getByRole('heading', { name: 'Example dialog' })).toBeVisible()
    await modals.dialog.getByRole('button', { name: 'Cancel' }).click()
    await expect(modals.dialog).toBeHidden()
  })

  test('native confirm accept updates status', async ({ page }) => {
    const modals = new ModalsPage(page)
    await modals.goto()
    page.once('dialog', (d) => d.accept())
    await modals.nativeConfirmButton.click()
    await expect(modals.confirmOutcome).toHaveText('You chose OK.')
  })
})
