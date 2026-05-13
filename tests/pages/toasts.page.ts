import type { Locator, Page } from '@playwright/test'

export class ToastsPage {
  constructor(readonly page: Page) {}

  async goto() {
    await this.page.goto('/#/toasts')
  }

  get heading(): Locator {
    return this.page.getByRole('heading', { name: 'Toasts' })
  }

  get successToastButton(): Locator {
    return this.page.getByRole('button', { name: 'Success toast' })
  }

  get errorToastButton(): Locator {
    return this.page.getByRole('button', { name: 'Error toast' })
  }
}
