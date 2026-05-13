import type { Locator, Page } from '@playwright/test'

export class DataTablePage {
  constructor(readonly page: Page) {}

  async goto() {
    await this.page.goto('/#/table')
  }

  get firstBodyRow(): Locator {
    return this.page.locator('tbody tr').first()
  }

  get nameSortButton(): Locator {
    return this.page.getByRole('button', { name: /^Name/ })
  }

  get filterInput(): Locator {
    return this.page.getByLabel('Filter')
  }

  get emptyState(): Locator {
    return this.page.getByTestId('table-empty')
  }

  async clickNameSort() {
    await this.nameSortButton.click()
  }
}
