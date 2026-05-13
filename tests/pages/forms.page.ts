import type { Locator, Page } from '@playwright/test'

export type RegistrationFormFields = {
  name: string
  email: string
  password: string
  username: string
}

export class FormsPage {
  constructor(readonly page: Page) {}

  async goto() {
    await this.page.goto('/#/forms')
  }

  get submitButton(): Locator {
    return this.page.getByRole('button', { name: 'Submit' })
  }

  get fullNameField(): Locator {
    return this.page.getByLabel('Full name')
  }

  get emailField(): Locator {
    return this.page.getByLabel('Email')
  }

  get passwordField(): Locator {
    return this.page.getByLabel('Password')
  }

  get usernameField(): Locator {
    return this.page.getByLabel('Username')
  }

  get firstAlert(): Locator {
    return this.page.getByRole('alert').first()
  }

  get formSuccess(): Locator {
    return this.page.getByTestId('form-success')
  }

  async submit() {
    await this.submitButton.click()
  }

  async fillRegistrationForm(fields: RegistrationFormFields) {
    await this.fullNameField.fill(fields.name)
    await this.emailField.fill(fields.email)
    await this.passwordField.fill(fields.password)
    await this.usernameField.fill(fields.username)
  }
}
