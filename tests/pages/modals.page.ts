import type { Locator, Page } from '@playwright/test'

export class ModalsPage {
  constructor(readonly page: Page) {}

  async goto() {
    await this.page.goto('/#/modals')
  }

  get heading(): Locator {
    return this.page.getByRole('heading', { name: 'Modals' })
  }

  get openDialogButton(): Locator {
    return this.page.getByRole('button', { name: 'Open dialog' })
  }

  get nativeConfirmButton(): Locator {
    return this.page.getByRole('button', { name: 'Native confirm' })
  }

  get dialog(): Locator {
    return this.page.getByRole('dialog')
  }

  get noteField(): Locator {
    return this.page.getByLabel('Note')
  }

  get confirmOutcome(): Locator {
    return this.page.getByRole('status')
  }
}
