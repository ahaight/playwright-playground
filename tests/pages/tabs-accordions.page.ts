import type { Locator, Page } from '@playwright/test'

export class TabsAccordionsPage {
  constructor(readonly page: Page) {}

  async goto() {
    await this.page.goto('/#/tabs-accordions')
  }

  get heading(): Locator {
    return this.page.getByRole('heading', { name: 'Tabs & accordions' })
  }

  get accountTab(): Locator {
    return this.page.getByRole('tab', { name: 'Account' })
  }

  get securityTab(): Locator {
    return this.page.getByRole('tab', { name: 'Security' })
  }

  get accountPanel(): Locator {
    return this.page.getByTestId('tab-account-panel')
  }

  get securityPanel(): Locator {
    return this.page.getByTestId('tab-security-panel')
  }

  get returnsAccordionTrigger(): Locator {
    return this.page.getByRole('button', { name: /Returns/ })
  }
}
