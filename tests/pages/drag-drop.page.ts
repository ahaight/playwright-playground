import type { Locator, Page } from '@playwright/test'

export class DragDropPage {
  constructor(readonly page: Page) {}

  async goto() {
    await this.page.goto('/#/drag-drop')
  }

  get heading(): Locator {
    return this.page.getByRole('heading', { name: 'Drag & drop' })
  }

  get orderDisplay(): Locator {
    return this.page.getByTestId('drag-order')
  }

  dragHandleFor(label: string): Locator {
    return this.page.getByRole('button', { name: `Drag handle for ${label}` })
  }
}
