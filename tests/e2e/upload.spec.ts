import { test, expect } from '@playwright/test'
import { UploadPage } from '../pages/upload.page'

test.describe('File upload', () => {
  test('lists chosen single file', async ({ page }) => {
    const upload = new UploadPage(page)
    await upload.goto()
    await expect(upload.heading).toBeVisible()
    await upload.singleFileInput.setInputFiles({
      name: 'fixture.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('hello'),
    })
    await expect(upload.singleFileList).toContainText('fixture.txt')
  })

  test('submit shows success toast', async ({ page }) => {
    const upload = new UploadPage(page)
    await upload.goto()
    await upload.submitButton.click()
    await expect(
      page.getByText('Upload simulated — files were not sent anywhere.'),
    ).toBeVisible()
  })
})
