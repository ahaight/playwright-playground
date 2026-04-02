import * as Accordion from '@radix-ui/react-accordion'
import * as Tabs from '@radix-ui/react-tabs'

export function TabsAccordionsPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Tabs & accordions
      </h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Radix Tabs and Accordion with keyboard-friendly semantics.
      </p>

      <section className="mt-10" aria-labelledby="tabs-heading">
        <h2 id="tabs-heading" className="text-lg font-medium">
          Tabs
        </h2>
        <Tabs.Root
          defaultValue="account"
          className="mt-4 max-w-lg rounded-lg border border-zinc-200 dark:border-zinc-800"
        >
          <Tabs.List
            className="flex border-b border-zinc-200 dark:border-zinc-800"
            aria-label="Settings sections"
          >
            <Tabs.Trigger
              value="account"
              className="flex-1 px-4 py-2 text-sm font-medium text-zinc-600 data-[state=active]:border-b-2 data-[state=active]:border-violet-600 data-[state=active]:text-violet-700 dark:text-zinc-400 dark:data-[state=active]:text-violet-300"
            >
              Account
            </Tabs.Trigger>
            <Tabs.Trigger
              value="security"
              className="flex-1 px-4 py-2 text-sm font-medium text-zinc-600 data-[state=active]:border-b-2 data-[state=active]:border-violet-600 data-[state=active]:text-violet-700 dark:text-zinc-400 dark:data-[state=active]:text-violet-300"
            >
              Security
            </Tabs.Trigger>
          </Tabs.List>
          <Tabs.Content value="account" className="p-4 text-sm">
            <p data-testid="tab-account-panel">
              Account settings: update your display name and email preferences
              here.
            </p>
          </Tabs.Content>
          <Tabs.Content value="security" className="p-4 text-sm">
            <p data-testid="tab-security-panel">
              Security: enable two-factor authentication and review active
              sessions.
            </p>
          </Tabs.Content>
        </Tabs.Root>
      </section>

      <section className="mt-12" aria-labelledby="accordion-heading">
        <h2 id="accordion-heading" className="text-lg font-medium">
          Accordion
        </h2>
        <Accordion.Root
          type="single"
          defaultValue="item-1"
          collapsible
          className="mt-4 max-w-lg rounded-lg border border-zinc-200 dark:border-zinc-800"
        >
          <Accordion.Item value="item-1" className="border-b border-zinc-200 dark:border-zinc-800">
            <Accordion.Header>
              <Accordion.Trigger className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium hover:bg-zinc-50 dark:hover:bg-zinc-900">
                Shipping
                <span aria-hidden className="text-zinc-400">
                  ▼
                </span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden">
              <div className="px-4 pb-3 text-sm text-zinc-600 dark:text-zinc-400">
                Standard delivery in 3–5 business days. Express options at
                checkout.
              </div>
            </Accordion.Content>
          </Accordion.Item>
          <Accordion.Item value="item-2" className="border-b border-zinc-200 dark:border-zinc-800">
            <Accordion.Header>
              <Accordion.Trigger className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium hover:bg-zinc-50 dark:hover:bg-zinc-900">
                Returns
                <span aria-hidden className="text-zinc-400">
                  ▼
                </span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden">
              <div className="px-4 pb-3 text-sm text-zinc-600 dark:text-zinc-400">
                Free returns within 30 days. Items must be unused with tags
                attached.
              </div>
            </Accordion.Content>
          </Accordion.Item>
          <Accordion.Item value="item-3">
            <Accordion.Header>
              <Accordion.Trigger className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium hover:bg-zinc-50 dark:hover:bg-zinc-900">
                Support
                <span aria-hidden className="text-zinc-400">
                  ▼
                </span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden">
              <div className="px-4 pb-3 text-sm text-zinc-600 dark:text-zinc-400">
                Contact support@example.com or use live chat weekdays 9–5.
              </div>
            </Accordion.Content>
          </Accordion.Item>
        </Accordion.Root>
      </section>
    </div>
  )
}
