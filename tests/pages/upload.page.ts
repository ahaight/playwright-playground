import type { Locator, Page } from '@playwright/test'

export class UploadPage {
  constructor(readonly page: Page) {}

  async goto() {
    await this.page.goto('/#/upload')
  }

  get heading(): Locator {
    return this.page.getByRole('heading', { name: 'File upload' })
  }

  get singleFileInput(): Locator {
    return this.page.locator('#file-single')
  }

  get submitButton(): Locator {
    return this.page.getByRole('button', { name: 'Submit' })
  }

  get singleFileList(): Locator {
    return this.page.getByTestId('single-file-list')
  }
}
