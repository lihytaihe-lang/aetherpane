# AetherPane Preview And Release Notes

## Local Preview

Use the development server for iterative work:

1. run `npm install`
2. run `npm run dev`
3. open:
   - `#/landing`
   - `#/showcase`
   - `#/dashboard`
   - `#/settings`

## Production Build

To generate a production build:

1. run `npm run build`
2. preview locally with `npm run preview`

Because the demo uses hash-based routing, static hosting is straightforward and does not require route rewrites for the demo pages.

## CI Expectations

The repository now includes a GitHub Actions workflow that:

- installs dependencies with `npm ci`
- installs Playwright Chromium for browser checks
- runs `npm run test:run`
- runs `npm run build`
- runs `npm run test:a11y:browser`
- runs `npm run test:visual`

## Current Verification Scope

The current automated checks now cover:

- route smoke tests
- accessibility smoke checks in Vitest
- browser accessibility checks in Playwright
- visual regression checks
- production build validation

Recommended next upgrades:

- component-level interaction tests
- deployment preview automation
