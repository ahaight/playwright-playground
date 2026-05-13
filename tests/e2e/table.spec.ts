import { test, expect } from '@playwright/test'
import { DataTablePage } from '../pages/data-table.page'

test.describe('Data table', () => {
  test('sorts by name column', async ({ page }) => {
    const table = new DataTablePage(page)
    await table.goto()
    await expect(table.firstBodyRow).toContainText('Ada Lovelace')
    await table.clickNameSort()
    await expect(table.firstBodyRow).toContainText('Ada Lovelace')
    await table.clickNameSort()
    await expect(table.firstBodyRow).toContainText('Whitfield Diffie')
  })

  test('empty state when filter matches nothing', async ({ page }) => {
    const table = new DataTablePage(page)
    await table.goto()
    await table.filterInput.fill('zzznomatchzzz')
    await expect(table.emptyState).toBeVisible()
  })
})
