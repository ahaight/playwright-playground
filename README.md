# Playwright Playground

A React + Vite app used to practice E2E testing with Playwright.

## GitHub Pages

- Public URL: `https://ahaight.github.io/playwright-playground/`
- The app is configured for project Pages hosting with Vite `base: '/playwright-playground/'`.
- Routing uses `HashRouter` so deep links work on GitHub Pages.

## CI/CD

GitHub Actions workflow: `.github/workflows/pages.yml`

On every push to `main`:

1. Install dependencies.
2. Install Playwright Chromium browser.
3. Run E2E tests (`npm run test:e2e`).
4. Build app (`npm run build`).
5. Deploy `dist` to GitHub Pages only if tests and build succeed.

For pull requests to `main`, tests and build run, but deployment does not run.

## Local Development

- Install deps: `npm ci`
- Start dev server: `npm run dev`
- Run E2E tests: `npm run test:e2e`
- Build production output: `npm run build`
