import type { Locator, Page } from '@playwright/test'

export class DatePickerPage {
  constructor(readonly page: Page) {}

  async goto() {
    await this.page.goto('/#/date-picker')
  }

  get heading(): Locator {
    return this.page.getByRole('heading', { name: 'Date picker' })
  }

  get appointmentTrigger(): Locator {
    return this.page.locator('#date-trigger')
  }

  get calendarDialog(): Locator {
    return this.page.getByRole('dialog', { name: 'Calendar' })
  }

  get selectedDateIso(): Locator {
    return this.page.getByTestId('selected-date')
  }
}
