import { test, expect } from '@playwright/test'
import { TabsAccordionsPage } from '../pages/tabs-accordions.page'

test.describe('Tabs & accordions', () => {
  test('switches tabs and shows matching panel', async ({ page }) => {
    const tabs = new TabsAccordionsPage(page)
    await tabs.goto()
    await expect(tabs.heading).toBeVisible()
    await expect(tabs.accountPanel).toBeVisible()
    await tabs.securityTab.click()
    await expect(tabs.securityPanel).toBeVisible()
    await expect(tabs.accountPanel).toBeHidden()
  })

  test('accordion exposes Returns content when triggered', async ({ page }) => {
    const tabs = new TabsAccordionsPage(page)
    await tabs.goto()
    await tabs.returnsAccordionTrigger.click()
    await expect(
      page.getByText('Free returns within 30 days', { exact: false }),
    ).toBeVisible()
  })
})
