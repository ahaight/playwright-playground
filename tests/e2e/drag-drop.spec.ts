import { test, expect } from '@playwright/test'
import { DragDropPage } from '../pages/drag-drop.page'

test.describe('Drag & drop', () => {
  test('shows heading and initial order', async ({ page }) => {
    const dragDrop = new DragDropPage(page)
    await dragDrop.goto()
    await expect(dragDrop.heading).toBeVisible()
    await expect(dragDrop.orderDisplay).toHaveText(
      'Alpha, Bravo, Charlie, Delta, Echo',
    )
  })

  test('renders five sortable rows with drag handles', async ({ page }) => {
    const dragDrop = new DragDropPage(page)
    await dragDrop.goto()
    for (const label of ['Alpha', 'Bravo', 'Charlie', 'Delta', 'Echo'] as const) {
      await expect(dragDrop.dragHandleFor(label)).toBeVisible()
    }
    await expect(
      page.getByRole('list', { name: 'Sortable list' }).getByRole('listitem'),
    ).toHaveCount(5)
  })
})
