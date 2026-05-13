import type { Locator, Page } from '@playwright/test'

export class HomePage {
  constructor(readonly page: Page) {}

  async goto() {
    await this.page.goto('/')
  }

  get practiceAreasHeading(): Locator {
    return this.page.getByRole('heading', { name: 'Practice areas' })
  }

  get practiceAreasNav(): Locator {
    return this.page.getByRole('navigation', { name: 'Practice areas' })
  }

  get formsLink(): Locator {
    return this.practiceAreasNav.getByRole('link', { name: 'Forms', exact: true })
  }

  get dataTableLink(): Locator {
    return this.practiceAreasNav.getByRole('link', { name: 'Data table', exact: true })
  }
}
