import type { Locator, Page } from '@playwright/test'

export class WizardPage {
  constructor(readonly page: Page) {}

  async goto() {
    await this.page.goto('/#/wizard')
  }

  get heading(): Locator {
    return this.page.getByRole('heading', { name: 'Wizard' })
  }

  get nextButton(): Locator {
    return this.page.getByRole('button', { name: 'Next' })
  }

  get backButton(): Locator {
    return this.page.getByRole('button', { name: 'Back' })
  }

  get cityField(): Locator {
    return this.page.getByLabel('City')
  }

  get step2Error(): Locator {
    return this.page.getByRole('alert')
  }

  get profileHeading(): Locator {
    return this.page.getByRole('heading', { name: 'Profile' })
  }

  get wizardSummary(): Locator {
    return this.page.getByTestId('wizard-summary')
  }
}
