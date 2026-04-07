# AetherPane Quality Baseline

## Purpose

This document records the current quality gates for the AetherPane demo system.

## Automated Checks

Current automated checks:

- route smoke tests via `npm run test:run`
- accessibility smoke checks using axe in Vitest
- browser accessibility checks using axe-core in Playwright
- production build verification via `npm run build`
- combined local gate via `npm run qa`
- release gate via `npm run qa:release`

## Accessibility Baseline

Current baseline expectations:

- keyboard focus should remain visible
- interactive controls should expose clear pressed state
- contrast should be reviewed in a real browser, not only in JSDOM
- reduced-motion users should not receive entrance animations or animated transitions
- page structure should preserve heading and navigation clarity

## Manual Visual Review

Before a major visual change is accepted, review:

- landing page hero balance
- showcase media framing
- dashboard density and shell hierarchy
- settings grouping and control readability
- component gallery consistency
- desktop and mobile rhythm

## Future Quality Work

Recommended next upgrades:

- keyboard navigation integration tests
- deployment preview checks on pull requests
- automated contrast trend checks for token changes
