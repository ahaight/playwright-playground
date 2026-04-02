import { test, expect } from '@playwright/test'

test.describe('Data table', () => {
  test('sorts by name column', async ({ page }) => {
    await page.goto('/#/table')
    const firstBodyRow = page.locator('tbody tr').first()
    await expect(firstBodyRow).toContainText('Ada Lovelace')
    await page.getByRole('button', { name: /^Name/ }).click()
    await expect(firstBodyRow).toContainText('Ada Lovelace')
    await page.getByRole('button', { name: /^Name/ }).click()
    await expect(firstBodyRow).toContainText('Whitfield Diffie')
  })

  test('empty state when filter matches nothing', async ({ page }) => {
    await page.goto('/#/table')
    await page.getByLabel('Filter').fill('zzznomatchzzz')
    await expect(page.getByTestId('table-empty')).toBeVisible()
  })
})
