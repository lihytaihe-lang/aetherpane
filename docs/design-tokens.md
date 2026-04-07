# AetherPane Design Tokens

## Purpose

This document captures the first practical token layer used by the AetherPane demo system.
It is intentionally small and focused on the visual language already proven in the current pages.

## Principles

- tokens should support readability before decoration
- tokens should favor calm hierarchy over visual novelty
- tokens should help pages feel like one family across landing, showcase, dashboard, and settings
- token growth should stay controlled and intentional

## Token Groups

### Color

- `--color-bg-page`: page background foundation
- `--color-surface-glass-start`: elevated glass surface start
- `--color-surface-glass-end`: elevated glass surface end
- `--color-surface-card`: standard premium card background
- `--color-line-soft`: soft border color
- `--color-text-primary`: main reading color
- `--color-text-muted`: secondary reading color
- `--color-accent`: primary premium accent
- `--color-accent-soft`: softer accent support

### Radius

- `--radius-xl`: large hero and shell surfaces
- `--radius-lg`: premium cards and panels
- `--radius-md`: smaller grouped controls
- `--radius-pill`: pills, topbars, and buttons

### Shadow

- `--shadow-soft`: standard elevated card shadow
- `--shadow-strong`: large showcase frame shadow

### Layout

- `--container-max`: max page width
- `--space-section`: desktop section rhythm
- `--space-section-mobile`: mobile section rhythm
- `--space-gap-lg`: large grid gap
- `--space-gap-md`: medium grid gap
- `--space-gap-sm`: small grid gap

### Motion

- `--motion-ease-standard`: shared interaction easing
- `--motion-duration-enter`: reveal timing
- `--motion-duration-interactive`: hover and control timing

## Usage Notes

- Keep glass tokens reserved for elevated layers such as topbars, floating shells, hero panels, and selected premium cards.
- Do not introduce alternate accent colors per page unless the system direction expands intentionally.
- Prefer semantic token naming over one-off page-specific names.
- Expand tokens only after a repeated pattern appears across multiple page types.

## Current Status

This token layer is enough for the current demo system.
Future versions may add:

- typography scale tokens
- stronger spacing scale tokens
- component-level semantic tokens
- light/dense shell variants
