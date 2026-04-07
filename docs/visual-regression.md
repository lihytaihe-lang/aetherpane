# AetherPane Visual Regression

## Purpose

This document records the first screenshot-based visual regression workflow for AetherPane.

## Commands

- `npm run test:visual`: compare current rendering against committed baseline screenshots
- `npm run test:visual:update`: intentionally refresh baseline screenshots after an approved visual change

## Coverage

Current screenshot routes:

- `#/landing`
- `#/showcase`
- `#/dashboard`
- `#/settings`
- `#/components`
- `#/repair`

Current viewports:

- desktop chromium
- mobile chromium

## Workflow

1. make the intended visual change
2. run `npm run test:visual`
3. if the diff is expected, run `npm run test:visual:update`
4. review updated screenshots before merging

## Stability Notes

- visual tests disable animations before capture
- reduced-motion support is already present in the app
- if typography or remote asset loading changes, review snapshot drift carefully
